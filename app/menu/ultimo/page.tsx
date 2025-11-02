"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, RotateCcw, Plus, Minus, ShoppingBag, WifiOff } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { getStoredOrders, addOfflineOrder, type StoredOrder } from "@/lib/offline-storage"

export default function UltimoPedidoPage() {
  const [lastOrder, setLastOrder] = useState<StoredOrder | null>(null)
  const [quantities, setQuantities] = useState<Record<number, number>>({})
  const [isOffline, setIsOffline] = useState(false)

  useEffect(() => {
    loadLastOrder()
    setIsOffline(!navigator.onLine)

    const handleOnline = () => setIsOffline(false)
    const handleOffline = () => setIsOffline(true)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  const loadLastOrder = () => {
    const orders = getStoredOrders()
    if (orders.length > 0) {
      // Obtener el último pedido completado
      const completedOrders = orders.filter((order) => order.status === "completed")
      if (completedOrders.length > 0) {
        const lastCompletedOrder = completedOrders[completedOrders.length - 1]
        setLastOrder(lastCompletedOrder)

        // Inicializar cantidades con las del último pedido
        const initialQuantities: Record<number, number> = {}
        lastCompletedOrder.items.forEach((item) => {
          initialQuantities[item.id] = item.quantity
        })
        setQuantities(initialQuantities)
      }
    }
  }

  const increaseQuantity = (id: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }))
  }

  const decreaseQuantity = (id: number) => {
    if ((quantities[id] || 0) > 0) {
      setQuantities((prev) => ({
        ...prev,
        [id]: Math.max(0, prev[id] - 1),
      }))
    }
  }

  const getTotalItems = () => {
    return Object.values(quantities).reduce((sum, qty) => sum + qty, 0)
  }

  const getTotalPrice = () => {
    if (!lastOrder) return 0
    return lastOrder.items.reduce((total, item) => {
      const qty = quantities[item.id] || 0
      return total + item.price * qty
    }, 0)
  }

  const handleRepeatOrder = () => {
    if (!lastOrder) return

    const newOrderItems = lastOrder.items
      .filter((item) => (quantities[item.id] || 0) > 0)
      .map((item) => ({
        ...item,
        quantity: quantities[item.id] || 0,
      }))

    if (newOrderItems.length === 0) return

    const newOrder = {
      items: newOrderItems,
      total: getTotalPrice(),
      status: "pending" as const,
    }

    addOfflineOrder(newOrder)

    // Redirigir a la página de pedidos activos
    window.location.href = "/pedidos"
  }

  if (!lastOrder) {
    return (
      <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <header className="sticky top-0 z-50 bg-white shadow-md">
          <div className="container mx-auto px-4 py-3 flex justify-between items-center">
            <Link href="/" className="flex items-center">
              <ChevronLeft size={24} className="mr-2" />
              <span className="text-lg font-medium">Repetir Último Pedido</span>
            </Link>
          </div>
        </header>

        <main className="flex-grow container mx-auto px-4 py-6">
          <Card>
            <CardContent className="p-8 text-center">
              <RotateCcw className="mx-auto h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-medium text-gray-700 mb-2">No hay pedidos anteriores</h3>
              <p className="text-gray-500 mb-6">
                Aún no has completado ningún pedido. Haz tu primer pedido para poder repetirlo fácilmente.
              </p>
              <Link href="/menu">
                <Button>
                  <ShoppingBag size={16} className="mr-2" />
                  Explorar Menú
                </Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <ChevronLeft size={24} className="mr-2" />
            <span className="text-lg font-medium">Repetir Último Pedido</span>
          </Link>
          <div className="flex items-center space-x-2">
            <RotateCcw size={20} className="text-blue-600" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-6">
        {isOffline && (
          <div className="mb-4 px-3 py-2 bg-amber-50 border border-amber-200 rounded-md flex items-center">
            <WifiOff size={16} className="text-amber-600 mr-2" />
            <span className="text-sm text-amber-800">Mostrando último pedido guardado en modo sin conexión</span>
          </div>
        )}

        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">Tu último pedido</h2>
          <p className="text-gray-600">Modifica las cantidades según tus preferencias actuales</p>
        </div>

        <div className="space-y-4 mb-6">
          {lastOrder.items.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4 flex">
                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=120&width=120"
                    alt={item.name}
                    width={120}
                    height={120}
                    className="rounded-lg object-cover"
                  />
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">Cantidad anterior: {item.quantity}</p>
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-blue-900">S/. {item.price.toFixed(2)}</p>

                    {(quantities[item.id] || 0) === 0 ? (
                      <Button size="sm" onClick={() => increaseQuantity(item.id)} className="h-8">
                        <Plus size={16} className="mr-1" /> Agregar
                      </Button>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => decreaseQuantity(item.id)}
                        >
                          <Minus size={14} />
                        </Button>
                        <span className="w-6 text-center">{quantities[item.id]}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => increaseQuantity(item.id)}
                        >
                          <Plus size={14} />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Order Summary */}
      {getTotalItems() > 0 && (
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4">
          <div className="flex justify-between items-center mb-3">
            <div>
              <p className="font-semibold">{getTotalItems()} items</p>
              <p className="text-sm text-gray-600">Total: S/. {getTotalPrice().toFixed(2)}</p>
            </div>
            <Button onClick={handleRepeatOrder} className="px-8">
              <RotateCcw size={16} className="mr-2" />
              Repetir Pedido
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

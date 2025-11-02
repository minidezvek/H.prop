"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ShoppingBag, Clock, MapPin, Phone, MessageCircle, WifiOff, Truck } from "lucide-react"
import Link from "next/link"
import { getStoredOrders, type StoredOrder } from "@/lib/offline-storage"

export default function PedidosPage() {
  const [orders, setOrders] = useState<StoredOrder[]>([])
  const [isOffline, setIsOffline] = useState(false)

  useEffect(() => {
    loadOrders()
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

  const loadOrders = () => {
    const storedOrders = getStoredOrders()
    // Filtrar solo pedidos activos (confirmados o pendientes)
    const activeOrders = storedOrders.filter((order) => order.status === "confirmed" || order.status === "pending")
    setOrders(activeOrders)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return "En preparación"
      case "pending":
        return "Pendiente"
      default:
        return "Desconocido"
    }
  }

  const getEstimatedTime = (status: string) => {
    switch (status) {
      case "confirmed":
        return "25-35 min"
      case "pending":
        return "Esperando confirmación"
      default:
        return "N/A"
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <ChevronLeft size={24} className="mr-2" />
            <span className="text-lg font-medium">Pedidos Activos</span>
          </Link>
          <div className="flex items-center space-x-2">
            <ShoppingBag size={20} className="text-orange-600" />
            <span className="text-sm font-medium">{orders.length}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-6">
        {isOffline && (
          <div className="mb-4 px-3 py-2 bg-amber-50 border border-amber-200 rounded-md flex items-center">
            <WifiOff size={16} className="text-amber-600 mr-2" />
            <span className="text-sm text-amber-800">Mostrando pedidos guardados en modo sin conexión</span>
          </div>
        )}

        {orders.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <ShoppingBag className="mx-auto h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-medium text-gray-700 mb-2">No tienes pedidos activos</h3>
              <p className="text-gray-500 mb-6">
                Cuando hagas un pedido, aparecerá aquí para que puedas seguir su estado en tiempo real.
              </p>
              <Link href="/menu">
                <Button>
                  <ShoppingBag size={16} className="mr-2" />
                  Hacer Pedido
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="flex items-center mb-1">
                        <h3 className="font-bold text-lg mr-2">Pedido #{order.id.slice(-6)}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                          {getStatusText(order.status)}
                        </span>
                        {order.createdOffline && (
                          <span className="ml-2 text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-800 flex items-center">
                            <WifiOff size={10} className="mr-1" />
                            Offline
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-lg">S/. {order.total.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock size={16} className="mr-2" />
                      <span>Tiempo estimado: {getEstimatedTime(order.status)}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Truck size={16} className="mr-2" />
                      <span>Delivery a domicilio</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin size={16} className="mr-2" />
                      <span>Av. Principal 123, Ica</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium mb-2">Items del pedido:</h4>
                    <div className="space-y-1">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span>
                            {item.quantity}x {item.name}
                          </span>
                          <span>S/. {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Phone size={14} className="mr-1" />
                      Llamar
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <MessageCircle size={14} className="mr-1" />
                      Chat
                    </Button>
                    <Button size="sm" className="flex-1">
                      Seguir Pedido
                    </Button>
                  </div>

                  {order.status === "confirmed" && (
                    <div className="mt-3 p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-green-800 font-medium">
                        🍽️ Tu pedido está siendo preparado con cuidado por nuestros chefs.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

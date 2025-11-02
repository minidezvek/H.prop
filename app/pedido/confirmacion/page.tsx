"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { CheckCircle, Clock, Phone, MessageSquare, AlertCircle, RefreshCw } from "lucide-react"
import { getOrderById, getCurrentOrder, debugStorage, type Order } from "@/lib/order-tracking-service"
import Link from "next/link"

export default function OrderConfirmation() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  const orderId = searchParams.get("orderId")

  const loadOrder = () => {
    console.log("🔍 Loading order with ID:", orderId)

    if (!orderId) {
      setError("No se proporcionó un ID de pedido válido")
      setLoading(false)
      return
    }

    // Debug storage
    debugStorage()

    // Intentar obtener el pedido
    let orderData = getOrderById(orderId)

    // Si no se encuentra, intentar con el backup
    if (!orderData) {
      console.log("🔄 Trying backup...")
      const currentOrder = getCurrentOrder()
      if (currentOrder && currentOrder.id === orderId) {
        orderData = currentOrder
        console.log("✅ Found in backup!")
      }
    }

    if (orderData) {
      console.log("✅ Order loaded successfully:", orderData)
      setOrder(orderData)
      setError(null)
    } else {
      console.log("❌ Order not found")
      setError(`No se encontró el pedido con ID: ${orderId}`)
    }

    setLoading(false)
  }

  const handleRetry = () => {
    setRetryCount(retryCount + 1)
    setLoading(true)
    setError(null)

    // Esperar un poco antes de reintentar
    setTimeout(() => {
      loadOrder()
    }, 1000)
  }

  useEffect(() => {
    loadOrder()
  }, [orderId, retryCount])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando confirmación...</p>
          {retryCount > 0 && <p className="text-sm text-gray-500">Reintento {retryCount}</p>}
        </div>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="container max-w-md mx-auto py-8 px-4">
        <Card className="border-red-100 bg-gradient-to-b from-red-50 to-white">
          <CardContent className="pt-6 text-center">
            <div className="flex justify-center mb-4">
              <AlertCircle className="h-16 w-16 text-red-500" />
            </div>

            <h1 className="text-2xl font-bold text-red-700 mb-2">Pedido no encontrado</h1>
            <p className="text-gray-600 mb-4">{error}</p>

            {orderId && (
              <div className="bg-gray-100 p-3 rounded mb-4">
                <p className="text-xs text-gray-600">ID buscado: {orderId}</p>
              </div>
            )}

            <div className="space-y-3">
              <Button onClick={handleRetry} className="w-full" variant="outline">
                <RefreshCw size={16} className="mr-2" />
                Reintentar
              </Button>

              <Link href="/mis-pedidos" className="block">
                <Button className="w-full">Ver Mis Pedidos</Button>
              </Link>

              <Link href="/menu" className="block">
                <Button variant="outline" className="w-full">
                  Hacer Nuevo Pedido
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const estimatedTime = new Date(order.estimatedDeliveryTime)
  const formattedTime = estimatedTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

  return (
    <div className="container max-w-md mx-auto py-8 px-4">
      <Card className="border-green-100 bg-gradient-to-b from-green-50 to-white">
        <CardContent className="pt-6 text-center">
          <div className="flex justify-center mb-4">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>

          <h1 className="text-2xl font-bold text-green-700 mb-2">¡Pedido Confirmado!</h1>

          <p className="text-gray-600 mb-6">Tu pedido #{order.id} ha sido recibido y está siendo procesado.</p>

          <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Estado:</span>
              <span className="font-medium text-blue-600">Recibido</span>
            </div>

            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Método:</span>
              <span className="font-medium">
                {order.deliveryMethod === "delivery" ? "Delivery a domicilio" : "Recoger en restaurante"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-600">Tiempo estimado:</span>
              <span className="font-medium flex items-center">
                <Clock size={16} className="mr-1 text-blue-500" />
                {formattedTime}
              </span>
            </div>
          </div>

          <div className="border-t border-b py-4 mb-6">
            <h3 className="font-medium mb-3">Resumen del Pedido</h3>

            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>
                    {item.quantity}x {item.name}
                  </span>
                  <span>S/. {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}

              <div className="border-t pt-2 mt-2 font-bold flex justify-between">
                <span>Total</span>
                <span>S/. {order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3">
          <Link href={`/pedido/${order.id}`} className="w-full">
            <Button className="w-full bg-blue-600 hover:bg-blue-700">Seguir mi Pedido</Button>
          </Link>

          <div className="grid grid-cols-2 gap-3 w-full">
            <Button variant="outline" className="flex items-center justify-center">
              <Phone size={16} className="mr-2" />
              Llamar
            </Button>
            <Button variant="outline" className="flex items-center justify-center">
              <MessageSquare size={16} className="mr-2" />
              Chat
            </Button>
          </div>

          <Link href="/" className="w-full">
            <Button variant="ghost" className="w-full">
              Volver al Inicio
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}

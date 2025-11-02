"use client"
import { useParams } from "next/navigation"
import { useOrderTracking } from "@/hooks/use-order-tracking"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, CheckCircle, Utensils, Package, Truck, Phone, MessageSquare, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { OrderStatus } from "@/lib/order-tracking-service"

export default function OrderTrackingPage() {
  const params = useParams()
  const orderId = params.id as string

  const { order, loading, error, getRemainingTime, getProgressPercentage } = useOrderTracking(orderId)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando información del pedido...</p>
        </div>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="container max-w-md mx-auto py-8 px-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-red-500 mb-4">{error || "No se encontró el pedido"}</p>
            <Link href="/mis-pedidos">
              <Button>Ver Mis Pedidos</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const progress = getProgressPercentage()
  const remainingTime = getRemainingTime()

  // Iconos y textos para cada estado
  const statusInfo = {
    [OrderStatus.RECEIVED]: {
      icon: <CheckCircle className="h-8 w-8 text-green-500" />,
      title: "Pedido Recibido",
      description: "Tu pedido ha sido confirmado y está siendo procesado.",
    },
    [OrderStatus.PREPARING]: {
      icon: <Utensils className="h-8 w-8 text-amber-500" />,
      title: "En Preparación",
      description: "Nuestros chefs están preparando tu pedido con los mejores ingredientes.",
    },
    [OrderStatus.READY]: {
      icon: <Package className="h-8 w-8 text-blue-500" />,
      title: "Listo para Entrega",
      description:
        order.deliveryMethod === "delivery"
          ? "Tu pedido está listo y será entregado pronto."
          : "Tu pedido está listo para recoger en el restaurante.",
    },
    [OrderStatus.DELIVERING]: {
      icon: <Truck className="h-8 w-8 text-purple-500" />,
      title: "En Camino",
      description: "Tu pedido está en camino a tu ubicación.",
    },
    [OrderStatus.COMPLETED]: {
      icon: <CheckCircle className="h-8 w-8 text-green-500" />,
      title: "Entregado",
      description: "Tu pedido ha sido entregado. ¡Buen provecho!",
    },
    [OrderStatus.CANCELLED]: {
      icon: <CheckCircle className="h-8 w-8 text-red-500" />,
      title: "Cancelado",
      description: "Este pedido ha sido cancelado.",
    },
  }

  const currentStatus = statusInfo[order.status]

  return (
    <div className="container max-w-md mx-auto py-8 px-4">
      <Link href="/mis-pedidos" className="flex items-center text-blue-600 mb-4">
        <ArrowLeft size={16} className="mr-1" />
        Volver a Mis Pedidos
      </Link>

      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-bold">Pedido #{order.id}</h1>
            <span className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</span>
          </div>

          {/* Estado actual */}
          <div className="flex items-center mb-6">
            {currentStatus.icon}
            <div className="ml-3">
              <h2 className="font-medium">{currentStatus.title}</h2>
              <p className="text-sm text-gray-600">{currentStatus.description}</p>
            </div>
          </div>

          {/* Barra de progreso */}
          <div className="mb-6">
            <div className="h-2 bg-gray-200 rounded-full">
              <div className="h-2 bg-blue-600 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>

            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>Recibido</span>
              <span>Preparando</span>
              <span>Listo</span>
              <span>Entregado</span>
            </div>
          </div>

          {/* Tiempo restante */}
          {order.status !== OrderStatus.COMPLETED && order.status !== OrderStatus.CANCELLED && (
            <div className="bg-blue-50 p-4 rounded-lg mb-6">
              <div className="flex items-center">
                <Clock className="h-5 w-5 text-blue-500 mr-2" />
                <div>
                  <p className="text-sm text-gray-600">Tiempo restante estimado</p>
                  <p className="font-medium">{remainingTime}</p>
                </div>
              </div>
            </div>
          )}

          {/* Detalles del pedido */}
          <div className="border-t pt-4 mb-6">
            <h3 className="font-medium mb-3">Detalles del Pedido</h3>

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

          {/* Historial de actualizaciones */}
          <div className="border-t pt-4 mb-6">
            <h3 className="font-medium mb-3">Historial de Actualizaciones</h3>

            <div className="space-y-4">
              {order.trackingUpdates.map((update, index) => (
                <div key={index} className="flex">
                  <div className="mr-3">
                    <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                    </div>
                    {index < order.trackingUpdates.length - 1 && (
                      <div className="h-full w-0.5 bg-blue-100 mx-auto"></div>
                    )}
                  </div>
                  <div className="pb-4">
                    <p className="text-sm font-medium">{statusInfo[update.status].title}</p>
                    <p className="text-xs text-gray-500">{new Date(update.timestamp).toLocaleString()}</p>
                    <p className="text-sm text-gray-600 mt-1">{update.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Botones de contacto */}
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="flex items-center justify-center">
              <Phone size={16} className="mr-2" />
              Llamar
            </Button>
            <Button variant="outline" className="flex items-center justify-center">
              <MessageSquare size={16} className="mr-2" />
              Chat
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

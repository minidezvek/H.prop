"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock } from "lucide-react"
import { getSimpleOrder, type Order } from "@/lib/order-service"
import Link from "next/link"

export default function PedidoExitoso() {
  const searchParams = useSearchParams()
  const [order, setOrder] = useState<Order | null>(null)
  const orderId = searchParams.get("id")

  useEffect(() => {
    if (orderId) {
      const orderData = getSimpleOrder(orderId)
      setOrder(orderData)
    }
  }, [orderId])

  if (!order) {
    return (
      <div className="container max-w-md mx-auto py-8 px-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-gray-600">Cargando información del pedido...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container max-w-md mx-auto py-8 px-4">
      <Card className="border-green-100 bg-gradient-to-b from-green-50 to-white">
        <CardContent className="pt-6 text-center">
          <div className="flex justify-center mb-4">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>

          <h1 className="text-2xl font-bold text-green-700 mb-2">¡Pedido Confirmado!</h1>
          <p className="text-gray-600 mb-6">Tu pedido #{order.id} ha sido recibido exitosamente.</p>

          <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Estado:</span>
              <span className="font-medium text-blue-600">Confirmado</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Método:</span>
              <span className="font-medium">
                {order.deliveryMethod === "delivery" ? "Delivery" : "Recoger en restaurante"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Tiempo estimado:</span>
              <span className="font-medium flex items-center">
                <Clock size={16} className="mr-1 text-blue-500" />
                30-45 min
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

          <div className="space-y-3">
            <Link href="/" className="block">
              <Button className="w-full">Volver al Inicio</Button>
            </Link>
            <Link href="/menu" className="block">
              <Button variant="outline" className="w-full">
                Hacer Otro Pedido
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

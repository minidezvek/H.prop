"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, CheckCircle, XCircle, ChevronRight, Phone, MessageSquare, RefreshCw } from "lucide-react"
import Link from "next/link"
import { getOrders, type Order, OrderStatus } from "@/lib/order-tracking-service"

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [activeTab, setActiveTab] = useState("active")

  useEffect(() => {
    // Cargar pedidos del localStorage
    const loadedOrders = getOrders()
    setOrders(loadedOrders)

    // Si no hay pedidos de ejemplo, crear algunos
    if (loadedOrders.length === 0) {
      // Aquí podríamos crear pedidos de ejemplo, pero por ahora lo dejamos vacío
    }
  }, [])

  // Filtrar pedidos según la pestaña activa
  const filteredOrders = orders.filter((order) => {
    if (activeTab === "active") {
      return order.status !== OrderStatus.COMPLETED && order.status !== OrderStatus.CANCELLED
    } else if (activeTab === "completed") {
      return order.status === OrderStatus.COMPLETED
    } else {
      return order.status === OrderStatus.CANCELLED
    }
  })

  // Ordenar por fecha (más recientes primero)
  filteredOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  // Función para obtener el icono según el estado
  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.RECEIVED:
        return <Clock className="h-5 w-5 text-blue-500" />
      case OrderStatus.PREPARING:
        return <Clock className="h-5 w-5 text-amber-500" />
      case OrderStatus.READY:
        return <Clock className="h-5 w-5 text-green-500" />
      case OrderStatus.DELIVERING:
        return <Clock className="h-5 w-5 text-purple-500" />
      case OrderStatus.COMPLETED:
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case OrderStatus.CANCELLED:
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return <Clock className="h-5 w-5 text-gray-500" />
    }
  }

  // Función para obtener el texto del estado
  const getStatusText = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.RECEIVED:
        return "Recibido"
      case OrderStatus.PREPARING:
        return "En preparación"
      case OrderStatus.READY:
        return "Listo para entrega"
      case OrderStatus.DELIVERING:
        return "En camino"
      case OrderStatus.COMPLETED:
        return "Completado"
      case OrderStatus.CANCELLED:
        return "Cancelado"
      default:
        return "Desconocido"
    }
  }

  return (
    <div className="container max-w-md mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Mis Pedidos</h1>
        <Link href="/menu">
          <Button variant="outline" size="sm">
            Nuevo Pedido
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="active" value={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList className="grid grid-cols-3">
          <TabsTrigger value="active">Activos</TabsTrigger>
          <TabsTrigger value="completed">Completados</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelados</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-4">
          {filteredOrders.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center py-12">
                <p className="text-gray-500 mb-4">No tienes pedidos activos</p>
                <Link href="/menu">
                  <Button>Hacer un Pedido</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <Card key={order.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <Link href={`/pedido/${order.id}`}>
                      <div className="p-4">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="font-medium">Pedido #{order.id}</h3>
                          <span className="text-sm text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="flex items-center mb-3">
                          {getStatusIcon(order.status)}
                          <span className="ml-2 text-sm font-medium">{getStatusText(order.status)}</span>
                        </div>

                        <div className="text-sm text-gray-600 mb-3">
                          {order.items.length} {order.items.length === 1 ? "item" : "items"} · S/.{" "}
                          {order.total.toFixed(2)}
                        </div>

                        <div className="flex items-center text-blue-600 text-sm">
                          <span>Ver detalles</span>
                          <ChevronRight size={16} />
                        </div>
                      </div>
                    </Link>

                    <div className="border-t grid grid-cols-2 divide-x">
                      <Button variant="ghost" className="rounded-none py-3 flex items-center justify-center">
                        <Phone size={16} className="mr-2" />
                        Llamar
                      </Button>
                      <Button variant="ghost" className="rounded-none py-3 flex items-center justify-center">
                        <MessageSquare size={16} className="mr-2" />
                        Chat
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-4">
          {filteredOrders.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center py-12">
                <p className="text-gray-500">No tienes pedidos completados</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <Card key={order.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <Link href={`/pedido/${order.id}`}>
                      <div className="p-4">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="font-medium">Pedido #{order.id}</h3>
                          <span className="text-sm text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="flex items-center mb-3">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <span className="ml-2 text-sm font-medium">Completado</span>
                        </div>

                        <div className="text-sm text-gray-600 mb-3">
                          {order.items.length} {order.items.length === 1 ? "item" : "items"} · S/.{" "}
                          {order.total.toFixed(2)}
                        </div>
                      </div>
                    </Link>

                    <div className="border-t grid grid-cols-2 divide-x">
                      <Button variant="ghost" className="rounded-none py-3 flex items-center justify-center">
                        <RefreshCw size={16} className="mr-2" />
                        Repetir Pedido
                      </Button>
                      <Link href={`/pedido/${order.id}`} className="w-full">
                        <Button variant="ghost" className="rounded-none py-3 flex items-center justify-center w-full">
                          <span>Ver detalles</span>
                          <ChevronRight size={16} className="ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="cancelled" className="mt-4">
          {filteredOrders.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center py-12">
                <p className="text-gray-500">No tienes pedidos cancelados</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium">Pedido #{order.id}</h3>
                      <span className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</span>
                    </div>

                    <div className="flex items-center mb-3">
                      <XCircle className="h-5 w-5 text-red-500" />
                      <span className="ml-2 text-sm font-medium">Cancelado</span>
                    </div>

                    <div className="text-sm text-gray-600">
                      {order.items.length} {order.items.length === 1 ? "item" : "items"} · S/. {order.total.toFixed(2)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, ShoppingBag, Star, Clock, WifiOff, Filter } from "lucide-react"
import { useOfflineReservations, useOfflineOrders } from "@/hooks/use-offline-data"
// Añadir el import para SyncStatusBadge al principio del archivo
import SyncStatusBadge from "@/components/sync-status-badge"

export default function UserHistory() {
  const { reservations, loading: loadingReservations } = useOfflineReservations()
  const { orders, loading: loadingOrders } = useOfflineOrders()
  const [isOffline, setIsOffline] = useState(false)

  // Combinar reservas y pedidos en un solo historial
  const historyItems = [
    ...orders.map((order) => ({
      id: order.id,
      type: "order" as const,
      date: new Date().toISOString().split("T")[0], // En una implementación real, esto vendría del servidor
      time: "19:30",
      items: order.items.map((item) => item.name),
      total: order.total,
      status: order.status,
      rating: Math.floor(Math.random() * 5) + 1, // Simulado
      createdOffline: order.createdOffline,
    })),
    ...reservations.map((reservation) => ({
      id: reservation.id,
      type: "reservation" as const,
      date: reservation.date,
      time: reservation.time,
      guests: reservation.guests,
      table: reservation.table,
      status: reservation.status,
      createdOffline: reservation.createdOffline,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  useEffect(() => {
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

  if (loadingReservations || loadingOrders) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Mi Historial</h2>
          <Button variant="outline" size="sm">
            <Filter size={16} className="mr-2" />
            Filtrar
          </Button>
        </div>

        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start">
                  <div className="p-2 rounded-full mr-3 bg-gray-200 animate-pulse"></div>
                  <div className="w-full">
                    <div className="h-5 bg-gray-200 rounded w-1/3 mb-2 animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-2 animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Mi Historial</h2>
        <Button variant="outline" size="sm">
          <Filter size={16} className="mr-2" />
          Filtrar
        </Button>
      </div>

      {isOffline && (
        <div className="px-3 py-2 bg-amber-50 border border-amber-200 rounded-md flex items-center">
          <WifiOff size={16} className="text-amber-600 mr-2" />
          <span className="text-sm text-amber-800">
            Mostrando datos guardados en modo sin conexión. Algunas acciones estarán limitadas.
          </span>
        </div>
      )}

      {historyItems.length === 0 ? (
        <Card>
          <CardContent className="p-6 text-center">
            <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-700 mb-2">No hay historial disponible</h3>
            <p className="text-gray-500 text-sm">Aún no tienes reservas ni pedidos en tu historial.</p>
          </CardContent>
        </Card>
      ) : (
        historyItems.map((item) => (
          <Card key={item.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start">
                  <div className={`p-2 rounded-full mr-3 ${item.type === "order" ? "bg-orange-100" : "bg-blue-100"}`}>
                    {item.type === "order" ? (
                      <ShoppingBag size={20} className="text-orange-600" />
                    ) : (
                      <Calendar size={20} className="text-blue-600" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center mb-1">
                      <h3 className="font-medium mr-2">{item.type === "order" ? "Pedido" : "Reserva"}</h3>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          item.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : item.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {item.status === "completed"
                          ? "Completado"
                          : item.status === "pending"
                            ? "Pendiente"
                            : item.status === "confirmed"
                              ? "Confirmado"
                              : "Cancelado"}
                      </span>
                      {item.type === "reservation" && <SyncStatusBadge reservationId={item.id} />}
                      {item.createdOffline && (
                        <span className="ml-2 text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-800 flex items-center">
                          <WifiOff size={10} className="mr-1" />
                          Offline
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <Clock size={14} className="mr-1" />
                      <span>
                        {item.date} - {item.time}
                      </span>
                    </div>

                    {item.type === "order" ? (
                      <div>
                        <p className="text-sm mb-1">{item.items.join(", ")}</p>
                        <p className="font-medium">Total: S/. {item.total.toFixed(2)}</p>
                        {item.rating && (
                          <div className="flex items-center mt-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={14}
                                  className={`${i < item.rating ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500 ml-2">Tu valoración</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm">
                          {item.guests} personas - {item.table}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <Button variant="outline" size="sm" disabled={isOffline && !item.createdOffline}>
                    {item.type === "order" ? "Repetir" : "Reservar de nuevo"}
                  </Button>
                  {item.type === "order" && !item.rating && (
                    <Button variant="outline" size="sm" disabled={isOffline}>
                      Valorar
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  )
}

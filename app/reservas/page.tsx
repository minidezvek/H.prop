"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, Calendar, Clock, Users, MapPin, Phone, MessageCircle, WifiOff, Share2 } from "lucide-react"
import Link from "next/link"
import { getStoredReservations, type StoredReservation } from "@/lib/offline-storage"

export default function ReservasPage() {
  const [reservations, setReservations] = useState<StoredReservation[]>([])
  const [isOffline, setIsOffline] = useState(false)

  useEffect(() => {
    loadReservations()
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

  const loadReservations = () => {
    const storedReservations = getStoredReservations()
    // Filtrar solo reservas activas (confirmadas o pendientes)
    const activeReservations = storedReservations.filter(
      (reservation) => reservation.status === "confirmed" || reservation.status === "pending",
    )
    setReservations(activeReservations)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Confirmada"
      case "pending":
        return "Pendiente"
      default:
        return "Desconocido"
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-PE", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const isToday = (dateString: string) => {
    const today = new Date()
    const reservationDate = new Date(dateString)
    return today.toDateString() === reservationDate.toDateString()
  }

  const isTomorrow = (dateString: string) => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const reservationDate = new Date(dateString)
    return tomorrow.toDateString() === reservationDate.toDateString()
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <ChevronLeft size={24} className="mr-2" />
            <span className="text-lg font-medium">Reservas Activas</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Calendar size={20} className="text-blue-600" />
            <span className="text-sm font-medium">{reservations.length}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-6">
        {isOffline && (
          <div className="mb-4 px-3 py-2 bg-amber-50 border border-amber-200 rounded-md flex items-center">
            <WifiOff size={16} className="text-amber-600 mr-2" />
            <span className="text-sm text-amber-800">Mostrando reservas guardadas en modo sin conexión</span>
          </div>
        )}

        {reservations.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Calendar className="mx-auto h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-medium text-gray-700 mb-2">No tienes reservas activas</h3>
              <p className="text-gray-500 mb-6">
                Cuando hagas una reserva, aparecerá aquí para que puedas gestionar todos los detalles.
              </p>
              <Link href="/reservar">
                <Button>
                  <Calendar size={16} className="mr-2" />
                  Hacer Reserva
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {reservations.map((reservation) => (
              <Card key={reservation.id} className={isToday(reservation.date) ? "border-blue-500 border-2" : ""}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="flex items-center mb-1">
                        <h3 className="font-bold text-lg mr-2">Mesa {reservation.table}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(reservation.status)}`}>
                          {getStatusText(reservation.status)}
                        </span>
                        {reservation.createdOffline && (
                          <span className="ml-2 text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-800 flex items-center">
                            <WifiOff size={10} className="mr-1" />
                            Offline
                          </span>
                        )}
                      </div>
                      {isToday(reservation.date) && <div className="text-sm font-medium text-blue-600 mb-1">¡Hoy!</div>}
                      {isTomorrow(reservation.date) && (
                        <div className="text-sm font-medium text-green-600 mb-1">Mañana</div>
                      )}
                    </div>
                    <Button variant="ghost" size="icon">
                      <Share2 size={16} />
                    </Button>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar size={16} className="mr-2" />
                      <span>{formatDate(reservation.date)}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock size={16} className="mr-2" />
                      <span>{reservation.time}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users size={16} className="mr-2" />
                      <span>{reservation.guests} personas</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin size={16} className="mr-2" />
                      <span>Kraken Restaurant - Ica, Perú</span>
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
                      Ver Detalles
                    </Button>
                  </div>

                  {isToday(reservation.date) && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-800 font-medium">
                        🎉 ¡Tu reserva es hoy! Te esperamos en Kraken Restaurant.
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

"use client"

import Link from "next/link"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Users, MapPin, ExternalLink } from "lucide-react"
import { useGoogleCalendar } from "@/hooks/use-google-calendar"
import { getStoredReservations } from "@/lib/offline-storage"

export default function CalendarPreview() {
  const { isAuthenticated, syncSettings, getKrakenEvents } = useGoogleCalendar()
  const [upcomingReservations, setUpcomingReservations] = useState<any[]>([])
  const [calendarEvents, setCalendarEvents] = useState<any[]>([])

  useEffect(() => {
    // Cargar reservas locales
    const reservations = getStoredReservations()
    const upcoming = reservations
      .filter((reservation) => {
        const reservationDate = new Date(`${reservation.date}T${reservation.time}:00`)
        return reservationDate > new Date()
      })
      .sort((a, b) => {
        const dateA = new Date(`${a.date}T${a.time}:00`)
        const dateB = new Date(`${b.date}T${b.time}:00`)
        return dateA.getTime() - dateB.getTime()
      })
      .slice(0, 5)

    setUpcomingReservations(upcoming)

    // Cargar eventos del calendario si está autenticado
    if (isAuthenticated && syncSettings.enabled) {
      loadCalendarEvents()
    }
  }, [isAuthenticated, syncSettings.enabled])

  const loadCalendarEvents = async () => {
    try {
      const events = await getKrakenEvents()
      setCalendarEvents(events)
    } catch (error) {
      console.error("Error cargando eventos del calendario:", error)
    }
  }

  const formatDate = (dateString: string, timeString: string) => {
    const date = new Date(`${dateString}T${timeString}:00`)
    return {
      date: date.toLocaleDateString("es-ES", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      time: date.toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    }
  }

  const isEventSynced = (reservationId: string) => {
    return calendarEvents.some((event) => event.extendedProperties?.private?.krakenReservationId === reservationId)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calendar className="mr-2 h-5 w-5 text-blue-600" />
          Vista Previa del Calendario
        </CardTitle>
      </CardHeader>
      <CardContent>
        {upcomingReservations.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="mx-auto h-12 w-12 text-gray-300 mb-3" />
            <p className="text-gray-500">No tienes reservas próximas</p>
            <Button className="mt-4" asChild>
              <Link href="/reservar">Hacer una reserva</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="font-medium text-gray-700 mb-3">Próximas reservas</h3>
            {upcomingReservations.map((reservation) => {
              const { date, time } = formatDate(reservation.date, reservation.time)
              const synced = isAuthenticated && syncSettings.enabled && isEventSynced(reservation.id)

              return (
                <div
                  key={reservation.id}
                  className={`p-4 rounded-lg border ${synced ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-200"}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <Calendar className="h-4 w-4 text-blue-600 mr-2" />
                        <span className="font-medium capitalize">{date}</span>
                        {synced && (
                          <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                            Sincronizado
                          </span>
                        )}
                      </div>

                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-2" />
                          <span>{time}</span>
                        </div>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-2" />
                          <span>
                            {reservation.guests} persona{reservation.guests > 1 ? "s" : ""} - {reservation.table}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span>Kraken Restaurant, Ica</span>
                        </div>
                      </div>
                    </div>

                    {synced && (
                      <Button variant="ghost" size="sm" asChild>
                        <a
                          href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=Reserva%20en%20Kraken%20Restaurant&dates=${reservation.date.replace(/-/g, "")}T${reservation.time.replace(":", "")}00/${reservation.date.replace(/-/g, "")}T${(Number.parseInt(reservation.time.split(":")[0]) + 2).toString().padStart(2, "0")}${reservation.time.split(":")[1]}00&details=Reserva%20para%20${reservation.guests}%20personas%20en%20${reservation.table}&location=Kraken%20Restaurant,%20Ica,%20Perú`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>

                  {!synced && isAuthenticated && syncSettings.enabled && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs text-amber-600">
                        Esta reserva no está sincronizada con tu calendario. Verifica tu configuración de
                        sincronización.
                      </p>
                    </div>
                  )}

                  {!isAuthenticated && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs text-blue-600">
                        Conecta tu cuenta de Google para sincronizar esta reserva con tu calendario.
                      </p>
                    </div>
                  )}
                </div>
              )
            })}

            {isAuthenticated && syncSettings.enabled && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Tip:</strong> Todas las nuevas reservas se sincronizarán automáticamente con tu Google
                  Calendar. Puedes ver y editar estos eventos directamente en tu aplicación de calendario.
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

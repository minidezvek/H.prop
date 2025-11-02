"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar, Clock, Users, CalendarClock, Bell, Share2 } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { simulatePushNotification } from "@/lib/notification-service"
import { useGoogleCalendar } from "@/hooks/use-google-calendar"
import ShareReservationModal from "@/components/share-reservation-modal"

export default function ReservationConfirmation() {
  const [isRecurring, setIsRecurring] = useState(false)
  const [withReminder, setWithReminder] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)
  const [reservationData, setReservationData] = useState<any>(null)

  const { syncReservation, syncSettings } = useGoogleCalendar()

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(async () => {
      setIsSubmitting(false)
      setIsConfirmed(true)

      // Datos de la reserva para sincronizar
      const newReservationData = {
        id: `reservation_${Date.now()}`,
        date: "2025-06-06",
        time: "20:00",
        guests: 2,
        table: "Mesa 5",
        customerName: "Usuario",
        customerEmail: "usuario@email.com",
      }

      setReservationData(newReservationData)

      // Sincronizar con Google Calendar si está habilitado
      if (syncSettings.enabled && syncSettings.autoSync) {
        try {
          const synced = await syncReservation(newReservationData)
          if (synced) {
            console.log("Reserva sincronizada con Google Calendar")
          }
        } catch (error) {
          console.error("Error sincronizando con Google Calendar:", error)
        }
      }

      // Enviar notificación de recordatorio
      if (withReminder && "Notification" in window && Notification.permission === "granted") {
        // Programar notificación para 5 segundos después (en una app real sería 24h antes)
        setTimeout(() => {
          simulatePushNotification(
            "Recordatorio de reserva",
            "Tu reserva para mañana a las 20:00 está confirmada",
            "/reservar",
            "/icon-192x192.png",
          )
        }, 5000)
      }
    }, 1500)
  }

  if (isConfirmed) {
    return (
      <>
        <Card className="text-center">
          <CardContent className="pt-6 pb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-green-600 mb-2">¡Reserva Confirmada!</h2>
            <p className="text-gray-600 mb-6">
              Tu reserva ha sido confirmada. Te hemos enviado un correo electrónico con los detalles.
            </p>

            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <div className="flex items-center mb-2">
                <Calendar size={16} className="mr-2 text-blue-600" />
                <span>Viernes, 6 de Junio, 2025</span>
              </div>
              <div className="flex items-center mb-2">
                <Clock size={16} className="mr-2 text-blue-600" />
                <span>20:00 hrs</span>
              </div>
              <div className="flex items-center">
                <Users size={16} className="mr-2 text-blue-600" />
                <span>2 personas - Mesa 5</span>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button className="flex-1" variant="outline">
                Modificar
              </Button>
              <Button className="flex-1" onClick={() => setShowShareModal(true)}>
                <Share2 className="mr-2 h-4 w-4" />
                Compartir
              </Button>
              <Button className="flex-1">Añadir al Calendario</Button>
            </div>
          </CardContent>
        </Card>

        {reservationData && (
          <ShareReservationModal
            isOpen={showShareModal}
            onClose={() => setShowShareModal(false)}
            reservation={reservationData}
          />
        )}
      </>
    )
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="font-medium text-lg mb-4">Confirma tu reserva</h3>

        <div className="space-y-4 mb-6">
          <div className="flex items-center">
            <Calendar size={20} className="mr-3 text-blue-600" />
            <div>
              <p className="font-medium">Viernes, 6 de Junio, 2025</p>
              <p className="text-sm text-gray-500">Fecha de reserva</p>
            </div>
          </div>

          <div className="flex items-center">
            <Clock size={20} className="mr-3 text-blue-600" />
            <div>
              <p className="font-medium">20:00 hrs</p>
              <p className="text-sm text-gray-500">Hora de reserva</p>
            </div>
          </div>

          <div className="flex items-center">
            <Users size={20} className="mr-3 text-blue-600" />
            <div>
              <p className="font-medium">2 personas - Mesa 5</p>
              <p className="text-sm text-gray-500">Capacidad y ubicación</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CalendarClock size={18} />
              <Label htmlFor="recurring">Reserva recurrente</Label>
            </div>
            <Switch id="recurring" checked={isRecurring} onCheckedChange={setIsRecurring} />
          </div>

          {isRecurring && (
            <div className="ml-7 space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="weekly" />
                <label htmlFor="weekly" className="text-sm">
                  Semanal (cada viernes)
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="biweekly" />
                <label htmlFor="biweekly" className="text-sm">
                  Quincenal
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="monthly" />
                <label htmlFor="monthly" className="text-sm">
                  Mensual
                </label>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bell size={18} />
              <Label htmlFor="reminder">Recordatorio 24h antes</Label>
            </div>
            <Switch id="reminder" checked={withReminder} onCheckedChange={setWithReminder} />
          </div>
        </div>

        <Button className="w-full" onClick={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? "Procesando..." : "Confirmar Reserva"}
        </Button>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Users, MapPin, Clock, Star } from "lucide-react"

export default function ReservationGuests() {
  const [guestCount, setGuestCount] = useState(2)
  const [selectedZone, setSelectedZone] = useState("")

  const incrementGuests = () => {
    if (guestCount < 20) setGuestCount(guestCount + 1)
  }

  const decrementGuests = () => {
    if (guestCount > 1) setGuestCount(guestCount - 1)
  }

  // Información de las zonas
  const zones = [
    {
      id: "terraza",
      name: "Terraza",
      description: "Vista panorámica, ambiente al aire libre",
      capacity: "2-8 personas",
      features: ["Vista exterior", "Aire fresco", "Romántico"],
      icon: "🌅",
    },
    {
      id: "general",
      name: "Zona General",
      description: "Ambiente principal del restaurante",
      capacity: "2-12 personas",
      features: ["Ambiente equilibrado", "Servicio rápido", "Familiar"],
      icon: "🍽️",
    },
    {
      id: "barra",
      name: "Zona de Barra",
      description: "Cerca del bar, ambiente animado",
      capacity: "2-6 personas",
      features: ["Cócteles frescos", "Ambiente social", "Vista al bar"],
      icon: "🍸",
    },
    {
      id: "vip",
      name: "Zona VIP",
      description: "Área exclusiva y privada",
      capacity: "4-15 personas",
      features: ["Servicio premium", "Privacidad", "Exclusivo"],
      icon: "👑",
    },
  ]

  // Días de la semana con horarios de puntos
  const pointsSchedule = [
    { day: "Lunes", timeRange: "2:00 PM - 4:00 PM" },
    { day: "Martes", timeRange: "2:00 PM - 4:00 PM" },
    { day: "Miércoles", timeRange: "2:00 PM - 4:00 PM" },
    { day: "Jueves", timeRange: "2:00 PM - 4:00 PM" },
  ]

  // Recomendación automática de zona basada en número de personas
  const getRecommendedZone = (guests: number) => {
    if (guests <= 2) return "terraza"
    if (guests <= 6) return "general"
    if (guests <= 8) return "barra"
    return "vip"
  }

  const recommendedZone = getRecommendedZone(guestCount)

  return (
    <div className="space-y-6">
      {/* Selector de Número de Personas */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-medium text-lg mb-4 flex items-center">
            <Users className="h-5 w-5 mr-2" />
            Número de personas
          </h3>

          <div className="flex items-center justify-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={decrementGuests}
              disabled={guestCount <= 1}
              className="h-12 w-12"
            >
              <Minus className="h-4 w-4" />
            </Button>

            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{guestCount}</div>
              <div className="text-sm text-gray-500">{guestCount === 1 ? "persona" : "personas"}</div>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={incrementGuests}
              disabled={guestCount >= 20}
              className="h-12 w-12"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Sistema de Puntos */}
      <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
        <CardContent className="pt-6">
          <div className="flex items-center justify-center mb-4">
            <Clock className="h-5 w-5 text-amber-600 mr-2" />
            <h3 className="font-semibold text-lg text-amber-800">Reserva 100 Puntos</h3>
            <Star className="h-5 w-5 text-amber-600 ml-2 fill-current" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {pointsSchedule.map((schedule, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border border-amber-200 text-center shadow-sm">
                <h4 className="font-medium text-gray-800 mb-1">{schedule.day}</h4>
                <p className="text-sm text-gray-600">{schedule.timeRange}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Selector de Zonas */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-medium text-lg mb-4 flex items-center">
            <MapPin className="h-5 w-5 mr-2" />
            Seleccione una Zona
          </h3>

          {/* Recomendación automática */}
          {guestCount > 0 && (
            <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 text-center">
                💡 Para {guestCount} {guestCount === 1 ? "persona" : "personas"} recomendamos:{" "}
                <strong>{zones.find((z) => z.id === recommendedZone)?.name}</strong>
              </p>
            </div>
          )}

          {/* Grid de zonas */}
          <div className="grid grid-cols-2 gap-3">
            {zones.map((zone) => (
              <Button
                key={zone.id}
                variant={selectedZone === zone.id ? "default" : "outline"}
                onClick={() => setSelectedZone(zone.id)}
                className={`h-auto p-4 flex flex-col items-center space-y-2 ${
                  zone.id === recommendedZone && selectedZone !== zone.id ? "border-blue-300 bg-blue-50" : ""
                }`}
              >
                <div className="text-2xl">{zone.icon}</div>
                <div className="text-center">
                  <div className="font-medium">{zone.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{zone.capacity}</div>
                </div>
                {zone.id === recommendedZone && (
                  <div className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Recomendado</div>
                )}
              </Button>
            ))}
          </div>

          {/* Información de la zona seleccionada */}
          {selectedZone && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              {(() => {
                const zone = zones.find((z) => z.id === selectedZone)
                return zone ? (
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">
                      {zone.icon} {zone.name}
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">{zone.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {zone.features.map((feature, index) => (
                        <span key={index} className="text-xs bg-white px-2 py-1 rounded-full border">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null
              })()}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Star } from "lucide-react"

export default function ReservationTime() {
  const [selectedTime, setSelectedTime] = useState("")

  // Horarios disponibles con información de disponibilidad
  const timeSlots = [
    { time: "1:00 PM", available: true },
    { time: "1:30 PM", available: true },
    { time: "2:00 PM", available: false },
    { time: "2:30 PM", available: true },
    { time: "3:00 PM", available: true },
    { time: "3:30 PM", available: true },
    { time: "4:00 PM", available: true },
    { time: "4:30 PM", available: true },
    { time: "5:00 PM", available: false },
    { time: "5:30 PM", available: true },
    { time: "6:00 PM", available: true },
    { time: "6:30 PM", available: true },
    { time: "7:00 PM", available: true },
    { time: "7:30 PM", available: false },
    { time: "8:00 PM", available: true },
    { time: "8:30 PM", available: true },
    { time: "9:00 PM", available: true },
    { time: "9:30 PM", available: true },
    { time: "10:00 PM", available: true },
    { time: "10:30 PM", available: true },
    { time: "11:00 PM", available: true },
  ]

  // Horarios de almuerzo y cena
  const lunchSlots = timeSlots.slice(0, 7) // 1:00 PM - 4:00 PM
  const dinnerSlots = timeSlots.slice(7) // 4:30 PM - 11:00 PM

  // Días de la semana con horarios de puntos
  const pointsSchedule = [
    { day: "Lunes", timeRange: "2:00 PM - 4:00 PM" },
    { day: "Martes", timeRange: "2:00 PM - 4:00 PM" },
    { day: "Miércoles", timeRange: "2:00 PM - 4:00 PM" },
    { day: "Jueves", timeRange: "2:00 PM - 4:00 PM" },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-medium text-lg mb-4">Selecciona una hora</h3>

          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-500 mb-3">Almuerzo</h4>
            <div className="grid grid-cols-3 gap-2">
              {lunchSlots.map((slot) => (
                <Button
                  key={slot.time}
                  variant={selectedTime === slot.time ? "default" : "outline"}
                  disabled={!slot.available}
                  onClick={() => setSelectedTime(slot.time)}
                  className={`text-sm ${!slot.available ? "bg-gray-100 text-gray-400" : ""}`}
                >
                  {slot.time}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-3">Cena</h4>
            <div className="grid grid-cols-3 gap-2">
              {dinnerSlots.map((slot) => (
                <Button
                  key={slot.time}
                  variant={selectedTime === slot.time ? "default" : "outline"}
                  disabled={!slot.available}
                  onClick={() => setSelectedTime(slot.time)}
                  className={`text-sm ${!slot.available ? "bg-gray-100 text-gray-400" : ""}`}
                >
                  {slot.time}
                </Button>
              ))}
            </div>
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

          <p className="text-center text-sm text-amber-700 mb-4">Gana puntos reservando en estos horarios especiales</p>

          <div className="grid grid-cols-2 gap-3">
            {pointsSchedule.map((schedule, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border border-amber-200 text-center shadow-sm">
                <h4 className="font-medium text-gray-800 mb-1">{schedule.day}</h4>
                <p className="text-sm text-gray-600">{schedule.timeRange}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-amber-100 rounded-lg">
            <p className="text-xs text-amber-800 text-center">
              💡 Los puntos se acreditan automáticamente después de tu visita
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

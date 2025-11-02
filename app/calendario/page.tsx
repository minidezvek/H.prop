"use client"

import { Calendar } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"

export default function CalendarPage() {
  const { isInitialized, isLoading } = useAuth()

  // Add error boundary at the top of the component
  if (!isInitialized && !isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Mi Calendario</h1>
            <p className="text-muted-foreground">Gestiona la sincronización de tus reservas con Google Calendar</p>
          </div>

          <Card>
            <CardContent className="p-12 text-center">
              <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold mb-2">Función en Desarrollo</h2>
              <p className="text-muted-foreground mb-6">
                La integración completa con Google Calendar estará disponible próximamente.
              </p>
              <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
                <p className="font-medium mb-2">Características que estarán disponibles:</p>
                <ul className="text-left space-y-1">
                  <li>• Sincronización automática de reservas</li>
                  <li>• Recordatorios personalizados</li>
                  <li>• Integración con múltiples calendarios</li>
                  <li>• Notificaciones inteligentes</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Mi Calendario</h1>
          <p className="text-muted-foreground">Gestiona la sincronización de tus reservas con Google Calendar</p>
        </div>

        <Card>
          <CardContent className="p-12 text-center">
            <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">Función en Desarrollo</h2>
            <p className="text-muted-foreground mb-6">
              La integración completa con Google Calendar estará disponible próximamente.
            </p>
            <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
              <p className="font-medium mb-2">Características que estarán disponibles:</p>
              <ul className="text-left space-y-1">
                <li>• Sincronización automática de reservas</li>
                <li>• Recordatorios personalizados</li>
                <li>• Integración con múltiples calendarios</li>
                <li>• Notificaciones inteligentes</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

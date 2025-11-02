"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, X } from "lucide-react"
import { useNotifications } from "@/hooks/use-notifications"

export default function PromotionNotification() {
  const [isVisible, setIsVisible] = useState(false)
  const [hasShown, setHasShown] = useState(false)
  const { isSubscribed, subscribe } = useNotifications()

  useEffect(() => {
    // Verificar si ya se ha mostrado la notificación
    const hasShownNotification = localStorage.getItem("promotion-notification-shown")
    if (hasShownNotification) {
      setHasShown(true)
      return
    }

    // Mostrar la notificación después de 3 segundos
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleSubscribe = async () => {
    const success = await subscribe()
    if (success) {
      setIsVisible(false)
      localStorage.setItem("promotion-notification-shown", "true")
      setHasShown(true)
    }
  }

  const handleDismiss = () => {
    setIsVisible(false)
    localStorage.setItem("promotion-notification-shown", "true")
    setHasShown(true)
  }

  if (!isVisible || isSubscribed || hasShown) {
    return null
  }

  return (
    <div className="fixed bottom-20 left-0 right-0 z-50 px-4 animate-fade-in-up">
      <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start">
            <div className="bg-blue-100 p-2 rounded-full mr-3">
              <Bell className="h-6 w-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h3 className="font-medium text-blue-800">¡No te pierdas nuestras promociones!</h3>
                <Button variant="ghost" size="icon" className="h-6 w-6 -mt-1 -mr-1" onClick={handleDismiss}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-sm text-blue-700 mt-1 mb-3">
                Activa las notificaciones para recibir ofertas exclusivas y recordatorios de tus reservas.
              </p>
              <div className="flex space-x-2">
                <Button size="sm" onClick={handleSubscribe}>
                  Activar notificaciones
                </Button>
                <Button variant="outline" size="sm" onClick={handleDismiss}>
                  Ahora no
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

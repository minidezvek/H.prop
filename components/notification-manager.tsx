"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Bell, BellOff, AlertTriangle, CheckCircle, Send } from "lucide-react"
import { useNotifications } from "@/hooks/use-notifications"
import { NotificationType } from "@/lib/notification-service"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function NotificationManager() {
  const {
    isSupported,
    isEnabled,
    isSubscribed,
    isLoading,
    preferences,
    subscribe,
    unsubscribe,
    updatePreferences,
    sendTestNotification,
  } = useNotifications()

  const [testStatus, setTestStatus] = useState<{ success: boolean; message: string } | null>(null)

  const handleSubscriptionToggle = async () => {
    if (isSubscribed) {
      await unsubscribe()
    } else {
      await subscribe()
    }
  }

  const handlePreferenceChange = (type: NotificationType, enabled: boolean) => {
    updatePreferences({ [type]: enabled })
  }

  const handleTestNotification = async (type: NotificationType) => {
    const success = await sendTestNotification(type)
    setTestStatus({
      success,
      message: success
        ? "Notificación enviada correctamente"
        : "No se pudo enviar la notificación. Verifica los permisos.",
    })

    // Limpiar el mensaje después de 3 segundos
    setTimeout(() => {
      setTestStatus(null)
    }, 3000)
  }

  if (!isSupported) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="mr-2 h-5 w-5 text-amber-500" />
            Notificaciones no soportadas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">
            Tu navegador no soporta notificaciones push. Para recibir notificaciones, intenta usar un navegador moderno
            como Chrome, Firefox, Edge o Safari.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Bell className="mr-2 h-5 w-5 text-blue-600" />
          Notificaciones Push
        </CardTitle>
        <CardDescription>
          Recibe notificaciones sobre promociones, recordatorios de reservas y actualizaciones de pedidos.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {testStatus && (
          <Alert
            className={`mb-4 ${testStatus.success ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"}`}
          >
            {testStatus.success ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-amber-600" />
            )}
            <AlertTitle className={testStatus.success ? "text-green-800" : "text-amber-800"}>
              {testStatus.success ? "Éxito" : "Atención"}
            </AlertTitle>
            <AlertDescription className={testStatus.success ? "text-green-700" : "text-amber-700"}>
              {testStatus.message}
            </AlertDescription>
          </Alert>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {isSubscribed ? <Bell className="h-5 w-5 text-blue-600" /> : <BellOff className="h-5 w-5 text-gray-400" />}
            <Label htmlFor="notifications-toggle" className="font-medium">
              {isSubscribed ? "Notificaciones activadas" : "Notificaciones desactivadas"}
            </Label>
          </div>
          <Switch
            id="notifications-toggle"
            checked={isSubscribed}
            onCheckedChange={handleSubscriptionToggle}
            disabled={isLoading || (!isEnabled && !isSubscribed)}
          />
        </div>

        {!isEnabled && !isSubscribed && (
          <Alert className="bg-amber-50 border-amber-200">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <AlertTitle className="text-amber-800">Permiso requerido</AlertTitle>
            <AlertDescription className="text-amber-700">
              Necesitas conceder permiso para recibir notificaciones.
              <Button
                variant="outline"
                size="sm"
                className="ml-2 border-amber-300 text-amber-800 hover:bg-amber-100"
                onClick={subscribe}
                disabled={isLoading}
              >
                Permitir notificaciones
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {isSubscribed && (
          <>
            <div className="pt-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Preferencias de notificaciones</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="promo-notifications" className="flex-grow">
                    Promociones y ofertas
                  </Label>
                  <Switch
                    id="promo-notifications"
                    checked={preferences[NotificationType.PROMOTION]}
                    onCheckedChange={(checked) => handlePreferenceChange(NotificationType.PROMOTION, checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="reservation-notifications" className="flex-grow">
                    Recordatorios de reservas
                  </Label>
                  <Switch
                    id="reservation-notifications"
                    checked={preferences[NotificationType.RESERVATION_REMINDER]}
                    onCheckedChange={(checked) =>
                      handlePreferenceChange(NotificationType.RESERVATION_REMINDER, checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="order-notifications" className="flex-grow">
                    Estado de pedidos
                  </Label>
                  <Switch
                    id="order-notifications"
                    checked={preferences[NotificationType.ORDER_STATUS]}
                    onCheckedChange={(checked) => handlePreferenceChange(NotificationType.ORDER_STATUS, checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="special-notifications" className="flex-grow">
                    Ofertas especiales
                  </Label>
                  <Switch
                    id="special-notifications"
                    checked={preferences[NotificationType.SPECIAL_OFFER]}
                    onCheckedChange={(checked) => handlePreferenceChange(NotificationType.SPECIAL_OFFER, checked)}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Probar notificaciones</h3>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleTestNotification(NotificationType.PROMOTION)}
                  disabled={!preferences[NotificationType.PROMOTION]}
                  className="flex items-center"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Promoción
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleTestNotification(NotificationType.RESERVATION_REMINDER)}
                  disabled={!preferences[NotificationType.RESERVATION_REMINDER]}
                  className="flex items-center"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Recordatorio
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleTestNotification(NotificationType.ORDER_STATUS)}
                  disabled={!preferences[NotificationType.ORDER_STATUS]}
                  className="flex items-center"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Estado de pedido
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleTestNotification(NotificationType.SPECIAL_OFFER)}
                  disabled={!preferences[NotificationType.SPECIAL_OFFER]}
                  className="flex items-center"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Oferta especial
                </Button>
              </div>
            </div>
          </>
        )}
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-4">
        <p className="text-xs text-gray-500">Puedes cambiar tus preferencias de notificaciones en cualquier momento.</p>
      </CardFooter>
    </Card>
  )
}

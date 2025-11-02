"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, Calendar, Tag, ShoppingBag, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NotificationType } from "@/lib/notification-service"

interface Notification {
  id: string
  type: NotificationType
  title: string
  body: string
  date: string
  read: boolean
  url: string
}

export default function NotificationHistory() {
  const [notifications, setNotifications] = useState<Notification[]>([])

  useEffect(() => {
    // Cargar notificaciones del almacenamiento local
    const storedNotifications = localStorage.getItem("notifications-history")
    if (storedNotifications) {
      setNotifications(JSON.parse(storedNotifications))
    } else {
      // Si no hay notificaciones guardadas, crear algunas de ejemplo
      const exampleNotifications: Notification[] = [
        {
          id: "1",
          type: NotificationType.PROMOTION,
          title: "¡Martes de Mariscos!",
          body: "2x1 en platos seleccionados de mariscos todos los martes",
          date: new Date(Date.now() - 86400000).toISOString(), // Ayer
          read: true,
          url: "/menu",
        },
        {
          id: "2",
          type: NotificationType.RESERVATION_REMINDER,
          title: "Recordatorio de reserva",
          body: "Tu reserva para hoy a las 20:00 está confirmada",
          date: new Date().toISOString(), // Hoy
          read: false,
          url: "/reservar",
        },
        {
          id: "3",
          type: NotificationType.ORDER_STATUS,
          title: "Pedido entregado",
          body: "Tu pedido #1234 ha sido entregado. ¡Buen provecho!",
          date: new Date(Date.now() - 172800000).toISOString(), // Hace 2 días
          read: true,
          url: "/perfil",
        },
        {
          id: "4",
          type: NotificationType.SPECIAL_OFFER,
          title: "¡Happy Hour Kraken!",
          body: "30% de descuento en bebidas de 6pm a 8pm",
          date: new Date(Date.now() - 259200000).toISOString(), // Hace 3 días
          read: true,
          url: "/menu",
        },
      ]
      setNotifications(exampleNotifications)
      localStorage.setItem("notifications-history", JSON.stringify(exampleNotifications))
    }
  }, [])

  const markAsRead = (id: string) => {
    const updatedNotifications = notifications.map((notification) =>
      notification.id === id ? { ...notification, read: true } : notification,
    )
    setNotifications(updatedNotifications)
    localStorage.setItem("notifications-history", JSON.stringify(updatedNotifications))
  }

  const deleteNotification = (id: string) => {
    const updatedNotifications = notifications.filter((notification) => notification.id !== id)
    setNotifications(updatedNotifications)
    localStorage.setItem("notifications-history", JSON.stringify(updatedNotifications))
  }

  const clearAllNotifications = () => {
    setNotifications([])
    localStorage.setItem("notifications-history", JSON.stringify([]))
  }

  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case NotificationType.PROMOTION:
        return <Tag className="h-5 w-5 text-blue-600" />
      case NotificationType.RESERVATION_REMINDER:
        return <Calendar className="h-5 w-5 text-green-600" />
      case NotificationType.ORDER_STATUS:
        return <ShoppingBag className="h-5 w-5 text-orange-600" />
      case NotificationType.SPECIAL_OFFER:
        return <Tag className="h-5 w-5 text-purple-600" />
      default:
        return <Bell className="h-5 w-5 text-gray-600" />
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
      return `Hoy, ${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`
    } else if (diffDays === 1) {
      return `Ayer, ${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`
    } else {
      return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center">
          <Bell className="mr-2 h-5 w-5 text-blue-600" />
          Historial de notificaciones
        </CardTitle>
        {notifications.length > 0 && (
          <Button variant="outline" size="sm" onClick={clearAllNotifications}>
            Borrar todo
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {notifications.length === 0 ? (
          <div className="text-center py-8">
            <Bell className="mx-auto h-12 w-12 text-gray-300 mb-3" />
            <p className="text-gray-500">No tienes notificaciones</p>
          </div>
        ) : (
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-3 rounded-lg border ${
                  notification.read ? "bg-white border-gray-200" : "bg-blue-50 border-blue-200"
                }`}
              >
                <div className="flex items-start">
                  <div className="mr-3">{getNotificationIcon(notification.type)}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className={`font-medium ${notification.read ? "" : "text-blue-800"}`}>
                        {notification.title}
                      </h4>
                      <Button variant="ghost" size="icon" onClick={() => deleteNotification(notification.id)}>
                        <Trash2 className="h-4 w-4 text-gray-500" />
                      </Button>
                    </div>
                    <p className={`text-sm ${notification.read ? "text-gray-600" : "text-blue-700"}`}>
                      {notification.body}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">{formatDate(notification.date)}</span>
                      {!notification.read && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs text-blue-600"
                          onClick={() => markAsRead(notification.id)}
                        >
                          Marcar como leído
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

"use client"

import { useState, useEffect } from "react"
import {
  isPushNotificationSupported,
  areNotificationsEnabled,
  requestNotificationPermission,
  subscribeToPushNotifications,
  unsubscribeFromPushNotifications,
  isSubscribedToPushNotifications,
  simulatePushNotification,
  getNotificationPreferences,
  saveNotificationPreferences,
  NotificationType,
  type NotificationPreferences,
} from "@/lib/notification-service"

export function useNotifications() {
  const [isSupported, setIsSupported] = useState<boolean>(false)
  const [isEnabled, setIsEnabled] = useState<boolean>(false)
  const [isSubscribed, setIsSubscribed] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    [NotificationType.PROMOTION]: true,
    [NotificationType.RESERVATION_REMINDER]: true,
    [NotificationType.ORDER_STATUS]: true,
    [NotificationType.SPECIAL_OFFER]: true,
  })

  // Cargar el estado inicial
  useEffect(() => {
    async function loadInitialState() {
      try {
        const supported = isPushNotificationSupported()
        setIsSupported(supported)

        if (supported) {
          const enabled = await areNotificationsEnabled()
          setIsEnabled(enabled)

          if (enabled) {
            const subscribed = await isSubscribedToPushNotifications()
            setIsSubscribed(subscribed)
          }

          // Cargar preferencias
          const savedPreferences = getNotificationPreferences()
          setPreferences(savedPreferences)
        }
      } catch (error) {
        console.error("Error al cargar estado de notificaciones:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadInitialState()
  }, [])

  // Solicitar permiso y suscribirse
  const subscribe = async (): Promise<boolean> => {
    setIsLoading(true)
    try {
      const permissionGranted = await requestNotificationPermission()
      setIsEnabled(permissionGranted)

      if (permissionGranted) {
        const subscription = await subscribeToPushNotifications()
        const success = !!subscription
        setIsSubscribed(success)
        return success
      }
      return false
    } catch (error) {
      console.error("Error al suscribirse:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  // Cancelar suscripción
  const unsubscribe = async (): Promise<boolean> => {
    setIsLoading(true)
    try {
      const success = await unsubscribeFromPushNotifications()
      setIsSubscribed(!success)
      return success
    } catch (error) {
      console.error("Error al cancelar suscripción:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  // Actualizar preferencias
  const updatePreferences = (newPreferences: Partial<NotificationPreferences>) => {
    const updatedPreferences = { ...preferences, ...newPreferences }
    setPreferences(updatedPreferences)
    saveNotificationPreferences(updatedPreferences)
  }

  // Enviar notificación de prueba
  const sendTestNotification = async (type: NotificationType): Promise<boolean> => {
    let title = "Kraken Restaurant"
    let body = "Esta es una notificación de prueba"
    let url = "/"

    switch (type) {
      case NotificationType.PROMOTION:
        title = "¡Nueva promoción!"
        body = "Disfruta de un 20% de descuento en ceviches este fin de semana."
        url = "/menu"
        break
      case NotificationType.RESERVATION_REMINDER:
        title = "Recordatorio de reserva"
        body = "Tu reserva para hoy a las 20:00 está confirmada."
        url = "/reservar"
        break
      case NotificationType.ORDER_STATUS:
        title = "Estado de tu pedido"
        body = "¡Tu pedido está listo para recoger!"
        url = "/perfil"
        break
      case NotificationType.SPECIAL_OFFER:
        title = "¡Oferta especial!"
        body = "Hoy 2x1 en postres. ¡No te lo pierdas!"
        url = "/menu"
        break
    }

    return await simulatePushNotification(title, body, url)
  }

  return {
    isSupported,
    isEnabled,
    isSubscribed,
    isLoading,
    preferences,
    subscribe,
    unsubscribe,
    updatePreferences,
    sendTestNotification,
  }
}

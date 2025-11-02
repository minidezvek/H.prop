"use client"

// Clave pública VAPID para Web Push
// En una implementación real, esto vendría de tu backend
const PUBLIC_VAPID_KEY = "BLBz5TJwMzOhNJ_jEf1q8g3fG_LRjQy9rLGJ-M4QHkEX9-hkbAQKGvFYCVbJj9o5_FS_T9hIJkJ9EDlkbr_JpVc"

// Función para convertir una clave base64 a Uint8Array
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/")
  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}

// Verificar si el navegador soporta notificaciones push
export function isPushNotificationSupported(): boolean {
  return "serviceWorker" in navigator && "PushManager" in window
}

// Verificar si las notificaciones están habilitadas
export async function areNotificationsEnabled(): Promise<boolean> {
  if (!isPushNotificationSupported()) {
    return false
  }

  const permission = await Notification.requestPermission()
  return permission === "granted"
}

// Solicitar permiso para notificaciones
export async function requestNotificationPermission(): Promise<boolean> {
  if (!isPushNotificationSupported()) {
    return false
  }

  try {
    const permission = await Notification.requestPermission()
    return permission === "granted"
  } catch (error) {
    console.error("Error al solicitar permiso de notificación:", error)
    return false
  }
}

// Suscribirse a notificaciones push
export async function subscribeToPushNotifications(): Promise<PushSubscription | null> {
  if (!isPushNotificationSupported()) {
    return null
  }

  try {
    const registration = await navigator.serviceWorker.ready
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(PUBLIC_VAPID_KEY),
    })

    // En una implementación real, enviarías esta suscripción a tu servidor
    console.log("Suscripción push creada:", JSON.stringify(subscription))

    // Guardar la suscripción localmente
    localStorage.setItem("push-subscription", JSON.stringify(subscription))

    return subscription
  } catch (error) {
    console.error("Error al suscribirse a notificaciones push:", error)
    return null
  }
}

// Cancelar suscripción a notificaciones push
export async function unsubscribeFromPushNotifications(): Promise<boolean> {
  if (!isPushNotificationSupported()) {
    return false
  }

  try {
    const registration = await navigator.serviceWorker.ready
    const subscription = await registration.pushManager.getSubscription()

    if (subscription) {
      await subscription.unsubscribe()

      // En una implementación real, notificarías a tu servidor
      console.log("Suscripción cancelada")

      // Eliminar la suscripción local
      localStorage.removeItem("push-subscription")

      return true
    }

    return false
  } catch (error) {
    console.error("Error al cancelar suscripción:", error)
    return false
  }
}

// Obtener la suscripción actual
export async function getCurrentPushSubscription(): Promise<PushSubscription | null> {
  if (!isPushNotificationSupported()) {
    return null
  }

  try {
    const registration = await navigator.serviceWorker.ready
    return await registration.pushManager.getSubscription()
  } catch (error) {
    console.error("Error al obtener suscripción actual:", error)
    return null
  }
}

// Verificar si el usuario está suscrito a notificaciones push
export async function isSubscribedToPushNotifications(): Promise<boolean> {
  const subscription = await getCurrentPushSubscription()
  return !!subscription
}

// Simular el envío de una notificación push (solo para demostración)
export async function simulatePushNotification(
  title: string,
  body: string,
  url = "/",
  icon = "/icon-192x192.png",
  actions: { action: string; title: string }[] = [],
): Promise<boolean> {
  if (!isPushNotificationSupported()) {
    return false
  }

  try {
    const registration = await navigator.serviceWorker.ready
    await registration.showNotification(title, {
      body,
      icon,
      badge: "/icon-192x192.png",
      vibrate: [100, 50, 100],
      data: {
        url,
        dateOfArrival: Date.now(),
        primaryKey: 1,
      },
      actions,
    })
    return true
  } catch (error) {
    console.error("Error al mostrar notificación:", error)
    return false
  }
}

// Tipos de notificaciones
export enum NotificationType {
  PROMOTION = "promotion",
  RESERVATION_REMINDER = "reservation_reminder",
  ORDER_STATUS = "order_status",
  SPECIAL_OFFER = "special_offer",
}

// Preferencias de notificaciones
export interface NotificationPreferences {
  [NotificationType.PROMOTION]: boolean
  [NotificationType.RESERVATION_REMINDER]: boolean
  [NotificationType.ORDER_STATUS]: boolean
  [NotificationType.SPECIAL_OFFER]: boolean
}

// Obtener preferencias de notificaciones
export function getNotificationPreferences(): NotificationPreferences {
  try {
    const preferences = localStorage.getItem("notification-preferences")
    if (preferences) {
      return JSON.parse(preferences)
    }
  } catch (error) {
    console.error("Error al obtener preferencias de notificaciones:", error)
  }

  // Valores predeterminados
  return {
    [NotificationType.PROMOTION]: true,
    [NotificationType.RESERVATION_REMINDER]: true,
    [NotificationType.ORDER_STATUS]: true,
    [NotificationType.SPECIAL_OFFER]: true,
  }
}

// Guardar preferencias de notificaciones
export function saveNotificationPreferences(preferences: NotificationPreferences): void {
  try {
    localStorage.setItem("notification-preferences", JSON.stringify(preferences))
  } catch (error) {
    console.error("Error al guardar preferencias de notificaciones:", error)
  }
}

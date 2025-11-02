"use client"

import { useState, useEffect } from "react"
import { Bell } from "lucide-react"
import Link from "next/link"

export default function NotificationBadge() {
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    // Cargar notificaciones del almacenamiento local
    const storedNotifications = localStorage.getItem("notifications-history")
    if (storedNotifications) {
      const notifications = JSON.parse(storedNotifications)
      const unread = notifications.filter((notification: { read: boolean }) => !notification.read).length
      setUnreadCount(unread)
    }

    // Actualizar el contador cuando cambian las notificaciones
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "notifications-history" && e.newValue) {
        const notifications = JSON.parse(e.newValue)
        const unread = notifications.filter((notification: { read: boolean }) => !notification.read).length
        setUnreadCount(unread)
      }
    }

    window.addEventListener("storage", handleStorageChange)

    // Simular la recepción de una nueva notificación después de 5 segundos
    const timer = setTimeout(() => {
      setUnreadCount((prev) => prev + 1)
    }, 5000)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      clearTimeout(timer)
    }
  }, [])

  return (
    <Link href="/notificaciones" className="relative">
      <Bell size={24} className="text-blue-900" />
      {unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {unreadCount}
        </span>
      )}
      <span className="text-xs mt-1">Notificaciones</span>
    </Link>
  )
}

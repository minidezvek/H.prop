"use client"

import { useState, useEffect } from "react"
import {
  getStoredMenu,
  getStoredReservations,
  getStoredOrders,
  getStoredFavorites,
  storeMenu,
  type StoredMenu,
  type StoredReservation,
  type StoredOrder,
} from "@/lib/offline-storage"

// Hook para el menú
export function useOfflineMenu() {
  const [menu, setMenu] = useState<StoredMenu | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Intentar cargar desde localStorage primero
    const storedMenu = getStoredMenu()
    if (storedMenu) {
      setMenu(storedMenu)
      setLoading(false)
    }

    // Si estamos online, intentar obtener la versión más reciente
    if (navigator.onLine) {
      fetchMenu()
        .then((newMenu) => {
          if (newMenu) {
            setMenu(newMenu)
            storeMenu(newMenu) // Actualizar la versión en caché
          }
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  // Función para obtener el menú del servidor
  async function fetchMenu(): Promise<StoredMenu | null> {
    try {
      // En una implementación real, aquí harías una llamada a la API
      // Simulamos una respuesta
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            categories: ["Entradas", "Ceviches", "Platos Principales", "Postres", "Bebidas"],
            items: [
              {
                id: 1,
                name: "Tequeños de Langostinos",
                description: "Tequeños rellenos de langostinos y queso, acompañados de salsa golf",
                price: 28,
                image: "/placeholder.svg?height=120&width=120",
                category: "Entradas",
              },
              {
                id: 2,
                name: "Causa de Pulpo",
                description: "Tradicional causa limeña coronada con pulpo al olivo",
                price: 32,
                image: "/placeholder.svg?height=120&width=120",
                category: "Entradas",
              },
              {
                id: 3,
                name: "Ceviche Clásico",
                description: "Pescado del día marinado en limón, cebolla, cilantro y ají",
                price: 38,
                image: "/placeholder.svg?height=120&width=120",
                category: "Ceviches",
                popular: true,
              },
              // Más elementos...
            ],
            lastUpdated: Date.now(),
          })
        }, 500)
      })
    } catch (error) {
      console.error("Error fetching menu:", error)
      return null
    }
  }

  return { menu, loading }
}

// Hook para las reservas
export function useOfflineReservations() {
  const [reservations, setReservations] = useState<StoredReservation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Cargar reservas almacenadas localmente
    const storedReservations = getStoredReservations()
    setReservations(storedReservations)
    setLoading(false)

    // Si estamos online, intentar sincronizar
    if (navigator.onLine) {
      // Aquí iría la lógica para sincronizar con el servidor
    }
  }, [])

  return { reservations, loading }
}

// Hook para los pedidos
export function useOfflineOrders() {
  const [orders, setOrders] = useState<StoredOrder[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Cargar pedidos almacenados localmente
    const storedOrders = getStoredOrders()
    setOrders(storedOrders)
    setLoading(false)

    // Si estamos online, intentar sincronizar
    if (navigator.onLine) {
      // Aquí iría la lógica para sincronizar con el servidor
    }
  }, [])

  return { orders, loading }
}

// Hook para los favoritos
export function useOfflineFavorites() {
  const [favorites, setFavorites] = useState<number[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Cargar favoritos almacenados localmente
    const storedFavorites = getStoredFavorites()
    setFavorites(storedFavorites)
    setLoading(false)

    // Si estamos online, intentar sincronizar
    if (navigator.onLine) {
      // Aquí iría la lógica para sincronizar con el servidor
    }
  }, [])

  return { favorites, loading }
}

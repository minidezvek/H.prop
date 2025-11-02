"use client"

// Tipos para los datos que almacenaremos
export interface StoredMenu {
  categories: string[]
  items: MenuItem[]
  lastUpdated: number
}

export interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: string
  popular?: boolean
}

export interface StoredReservation {
  id: string
  date: string
  time: string
  guests: number
  table: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  createdOffline?: boolean
}

export interface StoredOrder {
  id: string
  items: {
    id: number
    name: string
    price: number
    quantity: number
  }[]
  total: number
  status: "pending" | "confirmed" | "completed" | "cancelled"
  createdOffline?: boolean
}

// Claves para el almacenamiento
const STORAGE_KEYS = {
  MENU: "kraken_menu",
  USER_PROFILE: "kraken_user_profile",
  RESERVATIONS: "kraken_reservations",
  ORDERS: "kraken_orders",
  FAVORITES: "kraken_favorites",
  SYNC_QUEUE: "kraken_sync_queue",
}

// Funciones para el menú
export function storeMenu(menu: StoredMenu): void {
  try {
    localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(menu))
  } catch (error) {
    console.error("Error storing menu:", error)
  }
}

export function getStoredMenu(): StoredMenu | null {
  try {
    const storedMenu = localStorage.getItem(STORAGE_KEYS.MENU)
    return storedMenu ? JSON.parse(storedMenu) : null
  } catch (error) {
    console.error("Error retrieving menu:", error)
    return null
  }
}

// Funciones para reservas
export function storeReservations(reservations: StoredReservation[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.RESERVATIONS, JSON.stringify(reservations))
  } catch (error) {
    console.error("Error storing reservations:", error)
  }
}

export function getStoredReservations(): StoredReservation[] {
  try {
    const storedReservations = localStorage.getItem(STORAGE_KEYS.RESERVATIONS)
    return storedReservations ? JSON.parse(storedReservations) : []
  } catch (error) {
    console.error("Error retrieving reservations:", error)
    return []
  }
}

export function addOfflineReservation(reservation: Omit<StoredReservation, "id" | "createdOffline">): void {
  try {
    const reservations = getStoredReservations()
    const newReservation: StoredReservation = {
      ...reservation,
      id: `offline_${Date.now()}`,
      createdOffline: true,
    }
    reservations.push(newReservation)
    storeReservations(reservations)

    // Añadir a la cola de sincronización
    addToSyncQueue({
      type: "reservation",
      action: "create",
      data: newReservation,
    })
  } catch (error) {
    console.error("Error adding offline reservation:", error)
  }
}

// Funciones para pedidos
export function storeOrders(orders: StoredOrder[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders))
  } catch (error) {
    console.error("Error storing orders:", error)
  }
}

export function getStoredOrders(): StoredOrder[] {
  try {
    const storedOrders = localStorage.getItem(STORAGE_KEYS.ORDERS)
    return storedOrders ? JSON.parse(storedOrders) : []
  } catch (error) {
    console.error("Error retrieving orders:", error)
    return []
  }
}

export function addOfflineOrder(order: Omit<StoredOrder, "id" | "createdOffline">): void {
  try {
    const orders = getStoredOrders()
    const newOrder: StoredOrder = {
      ...order,
      id: `offline_${Date.now()}`,
      createdOffline: true,
    }
    orders.push(newOrder)
    storeOrders(orders)

    // Añadir a la cola de sincronización
    addToSyncQueue({
      type: "order",
      action: "create",
      data: newOrder,
    })
  } catch (error) {
    console.error("Error adding offline order:", error)
  }
}

// Funciones para favoritos
export function storeFavorites(favorites: number[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites))
  } catch (error) {
    console.error("Error storing favorites:", error)
  }
}

export function getStoredFavorites(): number[] {
  try {
    const storedFavorites = localStorage.getItem(STORAGE_KEYS.FAVORITES)
    return storedFavorites ? JSON.parse(storedFavorites) : []
  } catch (error) {
    console.error("Error retrieving favorites:", error)
    return []
  }
}

// Cola de sincronización para cuando se recupere la conexión
interface SyncQueueItem {
  type: "reservation" | "order" | "favorite" | "profile"
  action: "create" | "update" | "delete"
  data: any
  timestamp: number
}

export function addToSyncQueue(item: Omit<SyncQueueItem, "timestamp">): void {
  try {
    const queue = getSyncQueue()
    queue.push({
      ...item,
      timestamp: Date.now(),
    })
    localStorage.setItem(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify(queue))
  } catch (error) {
    console.error("Error adding to sync queue:", error)
  }
}

export function getSyncQueue(): SyncQueueItem[] {
  try {
    const queue = localStorage.getItem(STORAGE_KEYS.SYNC_QUEUE)
    return queue ? JSON.parse(queue) : []
  } catch (error) {
    console.error("Error retrieving sync queue:", error)
    return []
  }
}

export function clearSyncQueue(): void {
  localStorage.setItem(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify([]))
}

// Función para inicializar datos de ejemplo
export function initializeSampleData(): void {
  try {
    // Solo inicializar si no hay datos existentes
    const existingReservations = getStoredReservations()
    const existingOrders = getStoredOrders()

    if (existingReservations.length === 0) {
      // Añadir reservas de ejemplo
      const sampleReservations: StoredReservation[] = [
        {
          id: "sample_1",
          date: new Date().toISOString().split("T")[0], // Hoy
          time: "20:00",
          guests: 4,
          table: "Mesa 12",
          status: "confirmed",
        },
        {
          id: "sample_2",
          date: new Date(Date.now() + 86400000).toISOString().split("T")[0], // Mañana
          time: "19:30",
          guests: 2,
          table: "Mesa 8",
          status: "pending",
        },
      ]
      storeReservations(sampleReservations)
    }

    if (existingOrders.length === 0) {
      // Añadir pedidos de ejemplo
      const sampleOrders: StoredOrder[] = [
        {
          id: "order_1",
          items: [
            { id: 3, name: "Ceviche Clásico", price: 38, quantity: 1 },
            { id: 4, name: "Pulpo al Olivo", price: 45, quantity: 1 },
          ],
          total: 83,
          status: "confirmed",
        },
        {
          id: "order_completed_1",
          items: [
            { id: 1, name: "Tequeños de Langostinos", price: 28, quantity: 2 },
            { id: 5, name: "Arroz con Mariscos", price: 42, quantity: 1 },
          ],
          total: 98,
          status: "completed",
        },
      ]
      storeOrders(sampleOrders)
    }
  } catch (error) {
    console.error("Error initializing sample data:", error)
  }
}

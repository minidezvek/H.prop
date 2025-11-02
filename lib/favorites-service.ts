"use client"

import { getStoredFavorites, storeFavorites, addToSyncQueue } from "./offline-storage"

export interface FavoriteItem {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: string
  dateAdded: string
}

// Obtener favoritos
export function getFavorites(): number[] {
  return getStoredFavorites()
}

// Añadir a favoritos
export function addToFavorites(itemId: number): void {
  const favorites = getFavorites()
  if (!favorites.includes(itemId)) {
    const updatedFavorites = [...favorites, itemId]
    storeFavorites(updatedFavorites)

    // Añadir a la cola de sincronización
    addToSyncQueue({
      type: "favorite",
      action: "create",
      data: { itemId },
    })
  }
}

// Remover de favoritos
export function removeFromFavorites(itemId: number): void {
  const favorites = getFavorites()
  const updatedFavorites = favorites.filter((id) => id !== itemId)
  storeFavorites(updatedFavorites)

  // Añadir a la cola de sincronización
  addToSyncQueue({
    type: "favorite",
    action: "delete",
    data: { itemId },
  })
}

// Verificar si un item está en favoritos
export function isFavorite(itemId: number): boolean {
  const favorites = getFavorites()
  return favorites.includes(itemId)
}

// Obtener detalles de los items favoritos
export function getFavoriteItems(): FavoriteItem[] {
  const favoriteIds = getFavorites()

  // En una implementación real, esto vendría del servidor
  // Por ahora simulamos algunos items
  const allItems: FavoriteItem[] = [
    {
      id: 1,
      name: "Tequeños de Langostinos",
      description: "Tequeños rellenos de langostinos y queso, acompañados de salsa golf",
      price: 28,
      image: "/placeholder.svg?height=120&width=120",
      category: "Entradas",
      dateAdded: "2024-01-15",
    },
    {
      id: 2,
      name: "Causa de Pulpo",
      description: "Tradicional causa limeña coronada con pulpo al olivo",
      price: 32,
      image: "/placeholder.svg?height=120&width=120",
      category: "Entradas",
      dateAdded: "2024-01-10",
    },
    {
      id: 3,
      name: "Ceviche Clásico",
      description: "Pescado del día marinado en limón, cebolla, cilantro y ají",
      price: 38,
      image: "/placeholder.svg?height=120&width=120",
      category: "Ceviches",
      dateAdded: "2024-01-20",
    },
    {
      id: 4,
      name: "Pulpo al Olivo",
      description: "Pulpo tierno con salsa de olivo cremosa",
      price: 45,
      image: "/placeholder.svg?height=120&width=120",
      category: "Entradas",
      dateAdded: "2024-01-18",
    },
    {
      id: 5,
      name: "Arroz con Mariscos",
      description: "Arroz amarillo con mariscos frescos del día",
      price: 42,
      image: "/placeholder.svg?height=120&width=120",
      category: "Platos Principales",
      dateAdded: "2024-01-12",
    },
  ]

  return allItems
    .filter((item) => favoriteIds.includes(item.id))
    .sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())
}

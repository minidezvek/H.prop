"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Plus, Minus, Star, WifiOff, Heart } from "lucide-react"
import { useOfflineMenu } from "@/hooks/use-offline-data"
import { addToFavorites, removeFromFavorites, isFavorite } from "@/lib/favorites-service"

interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  image: string
  popular?: boolean
}

interface MenuCategoryProps {
  title: string
  items: MenuItem[]
}

export default function MenuCategory({ title, items }: MenuCategoryProps) {
  const { menu, loading } = useOfflineMenu()
  const [quantities, setQuantities] = useState<Record<number, number>>({})
  const [favorites, setFavorites] = useState<Record<number, boolean>>({})

  // Si estamos offline y tenemos datos en caché, usamos esos
  const isOffline = typeof navigator !== "undefined" && !navigator.onLine
  const offlineItems =
    isOffline && menu
      ? menu.items.filter((item) => {
          // Filtrar por categoría si el título coincide con alguna categoría
          return menu.categories.includes(title) ? item.category === title : false
        })
      : null

  const displayItems = isOffline && offlineItems ? offlineItems : items

  useEffect(() => {
    // Cargar estado de favoritos para todos los items
    const favoriteStates: Record<number, boolean> = {}
    displayItems.forEach((item) => {
      favoriteStates[item.id] = isFavorite(item.id)
    })
    setFavorites(favoriteStates)
  }, [displayItems])

  // Si estamos cargando o no hay datos, mostramos un estado de carga
  if (loading && isOffline) {
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <Card key={i}>
              <CardContent className="p-4 flex">
                <div className="w-[120px] h-[120px] bg-gray-200 rounded-lg animate-pulse"></div>
                <div className="ml-4 flex-1">
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3 mb-4 animate-pulse"></div>
                  <div className="flex justify-between items-center">
                    <div className="h-6 bg-gray-200 rounded w-1/4 animate-pulse"></div>
                    <div className="h-8 bg-gray-200 rounded w-1/4 animate-pulse"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  // Si estamos offline y no hay datos en caché
  if (isOffline && !offlineItems) {
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        <Card>
          <CardContent className="p-6 text-center">
            <WifiOff className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-700 mb-2">Sin datos disponibles</h3>
            <p className="text-gray-500 text-sm">
              No hay datos de menú disponibles en modo sin conexión. Conéctate a internet para ver el menú completo.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const increaseQuantity = (id: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }))
  }

  const decreaseQuantity = (id: number) => {
    if ((quantities[id] || 0) > 0) {
      setQuantities((prev) => ({
        ...prev,
        [id]: prev[id] - 1,
      }))
    }
  }

  const toggleFavorite = (itemId: number) => {
    const isCurrentlyFavorite = favorites[itemId]
    if (isCurrentlyFavorite) {
      removeFromFavorites(itemId)
    } else {
      addToFavorites(itemId)
    }
    setFavorites((prev) => ({
      ...prev,
      [itemId]: !isCurrentlyFavorite,
    }))
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      {isOffline && (
        <div className="mb-4 px-3 py-2 bg-amber-50 border border-amber-200 rounded-md flex items-center">
          <WifiOff size={16} className="text-amber-600 mr-2" />
          <span className="text-sm text-amber-800">Mostrando datos guardados en modo sin conexión</span>
        </div>
      )}
      <div className="space-y-4">
        {displayItems.map((item) => (
          <Card key={item.id}>
            <CardContent className="p-4 flex">
              <div className="relative">
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  width={120}
                  height={120}
                  className="rounded-lg object-cover"
                />
                <div className="absolute top-2 right-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 bg-white/80 hover:bg-white"
                    onClick={() => toggleFavorite(item.id)}
                  >
                    <Heart size={16} className={favorites[item.id] ? "text-red-500 fill-current" : "text-gray-400"} />
                  </Button>
                </div>
                {item.popular && (
                  <div className="absolute top-0 left-0 bg-yellow-500 text-white text-xs px-2 py-1 rounded-tl-lg rounded-br-lg flex items-center">
                    <Star size={12} className="mr-1" fill="currentColor" />
                    Popular
                  </div>
                )}
              </div>
              <div className="ml-4 flex-1">
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-blue-900">S/. {item.price.toFixed(2)}</p>

                  {(quantities[item.id] || 0) === 0 ? (
                    <Button size="sm" onClick={() => increaseQuantity(item.id)} className="h-8">
                      <Plus size={16} className="mr-1" /> Agregar
                    </Button>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        <Minus size={14} />
                      </Button>
                      <span className="w-6 text-center">{quantities[item.id]}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => increaseQuantity(item.id)}
                      >
                        <Plus size={14} />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

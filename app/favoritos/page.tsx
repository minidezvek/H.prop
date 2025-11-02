"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, Heart, Plus, Minus, Star, WifiOff, ShoppingBag } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { getFavoriteItems, removeFromFavorites, type FavoriteItem } from "@/lib/favorites-service"

export default function FavoritosPage() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([])
  const [quantities, setQuantities] = useState<Record<number, number>>({})
  const [isOffline, setIsOffline] = useState(false)

  useEffect(() => {
    loadFavorites()
    setIsOffline(!navigator.onLine)

    const handleOnline = () => setIsOffline(false)
    const handleOffline = () => setIsOffline(true)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  const loadFavorites = () => {
    const favoriteItems = getFavoriteItems()
    setFavorites(favoriteItems)
  }

  const handleRemoveFromFavorites = (itemId: number) => {
    removeFromFavorites(itemId)
    loadFavorites()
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

  const getTotalItems = () => {
    return Object.values(quantities).reduce((sum, qty) => sum + qty, 0)
  }

  const getTotalPrice = () => {
    return favorites.reduce((total, item) => {
      const qty = quantities[item.id] || 0
      return total + item.price * qty
    }, 0)
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <ChevronLeft size={24} className="mr-2" />
            <span className="text-lg font-medium">Mis Favoritos</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Heart size={20} className="text-red-500" />
            <span className="text-sm font-medium">{favorites.length}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-6">
        {isOffline && (
          <div className="mb-4 px-3 py-2 bg-amber-50 border border-amber-200 rounded-md flex items-center">
            <WifiOff size={16} className="text-amber-600 mr-2" />
            <span className="text-sm text-amber-800">Mostrando favoritos guardados en modo sin conexión</span>
          </div>
        )}

        {favorites.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Heart className="mx-auto h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-medium text-gray-700 mb-2">No tienes favoritos aún</h3>
              <p className="text-gray-500 mb-6">
                Explora nuestro menú y marca tus platos favoritos para encontrarlos fácilmente aquí.
              </p>
              <Link href="/menu">
                <Button>
                  <ShoppingBag size={16} className="mr-2" />
                  Explorar Menú
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {favorites.map((item) => (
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
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold">{item.name}</h3>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveFromFavorites(item.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <Heart size={16} fill="currentColor" />
                      </Button>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <Star size={12} className="mr-1" />
                      <span>{item.category}</span>
                    </div>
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
        )}
      </main>

      {/* Cart Summary */}
      {getTotalItems() > 0 && (
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4">
          <div className="flex justify-between items-center mb-3">
            <div>
              <p className="font-semibold">{getTotalItems()} items</p>
              <p className="text-sm text-gray-600">Total: S/. {getTotalPrice().toFixed(2)}</p>
            </div>
            <Button className="px-8">Agregar al Carrito</Button>
          </div>
        </div>
      )}
    </div>
  )
}

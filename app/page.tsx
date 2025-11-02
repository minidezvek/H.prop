"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Calendar, ShoppingBag, Star, Clock, History } from "lucide-react"
import QuickFlashPromo from "@/components/quick-flash-promo"
import AccessibilityToggle from "@/components/accessibility-toggle"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Importar el componente NotificationBadge
import NotificationBadge from "@/components/notification-badge"

// Añadir el import para PromotionNotification al principio del archivo
import PromotionNotification from "@/components/promotion-notification"

import { useAuth } from "@/hooks/use-auth"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Home() {
  const { isAuthenticated, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=40&h=40&fit=crop"
              alt="Kraken Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-2xl font-bold text-blue-900">Kraken</span>
          </Link>
          <div className="flex items-center space-x-4">
            <AccessibilityToggle />
            <Link href="/perfil">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Image
                  src={user?.avatar || "/placeholder.svg?height=32&width=32"}
                  alt="Perfil"
                  width={32}
                  height={32}
                  className="rounded-full"
                />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-6">
        {/* Welcome Message */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">¡Hola, {user?.name?.split(" ")[0]}! 👋</h1>
          <p className="text-gray-600">¿Qué te apetece hoy?</p>
        </div>

        {/* Quick Flash Promo */}
        <QuickFlashPromo />

        {/* Main Actions */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Link href="/reservar" className="w-full">
            <Card className="h-40 bg-gradient-to-br from-blue-500 to-blue-700 text-white hover:shadow-lg transition-shadow">
              <CardContent className="flex flex-col items-center justify-center h-full p-4">
                <Calendar size={40} />
                <h2 className="text-xl font-bold mt-2">Reservar Mesa</h2>
                <p className="text-sm text-blue-100">Disponibilidad en tiempo real</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/menu" className="w-full">
            <Card className="h-40 bg-gradient-to-br from-orange-500 to-orange-700 text-white hover:shadow-lg transition-shadow">
              <CardContent className="flex flex-col items-center justify-center h-full p-4">
                <ShoppingBag size={40} />
                <h2 className="text-xl font-bold mt-2">Pedir Ahora</h2>
                <p className="text-sm text-orange-100">Delivery o para recoger</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="promociones" className="mb-8">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="promociones">Promociones</TabsTrigger>
            <TabsTrigger value="populares">Más Populares</TabsTrigger>
            <TabsTrigger value="historial">Mi Historial</TabsTrigger>
          </TabsList>

          <TabsContent value="promociones" className="space-y-4">
            <PromoCard
              title="Martes de Mariscos"
              description="2x1 en platos seleccionados de mariscos todos los martes"
              image="/placeholder.svg?height=200&width=400"
              discount="2x1"
            />
            <PromoCard
              title="Happy Hour Kraken"
              description="30% de descuento en bebidas de 6pm a 8pm"
              image="/placeholder.svg?height=200&width=400"
              discount="30%"
            />
          </TabsContent>

          <TabsContent value="populares" className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <PopularDishCard
                name="Pulpo al Olivo"
                rating={4.9}
                image="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=120&h=120&fit=crop"
                price="S/. 45.00"
              />
              <PopularDishCard
                name="Hamburguesa Clásica"
                rating={4.3}
                image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=120&h=120&fit=crop"
                price="S/. 18.00"
              />
              <PopularDishCard
                name="Ceviche Mixto"
                rating={4.8}
                image="https://images.unsplash.com/photo-1512838243191-e81e8f66f1fd?w=120&h=120&fit=crop"
                price="S/. 38.00"
              />
              <PopularDishCard
                name="Hamburguesa Kraken"
                rating={4.6}
                image="https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=120&h=120&fit=crop"
                price="S/. 26.00"
              />
              <PopularDishCard
                name="Lomo Saltado"
                rating={4.5}
                image="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=120&h=120&fit=crop"
                price="S/. 36.00"
              />
              <PopularDishCard
                name="Alitas BBQ"
                rating={4.9}
                image="https://images.unsplash.com/photo-1608039755401-742074f0548d?w=120&h=120&fit=crop"
                price="S/. 26.00"
              />
            </div>
          </TabsContent>

          <TabsContent value="historial" className="space-y-4">
            <HistoryCard
              type="Reserva"
              date="15 Jun, 2025"
              details="Mesa para 4 personas, 8:00 PM"
              status="Confirmada"
            />
            <HistoryCard
              type="Pedido"
              date="10 Jun, 2025"
              details="1x Ceviche, 2x Chicharrón de Pescado"
              status="Entregado"
            />
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">Acceso Rápido</h2>
          <div className="grid grid-cols-2 gap-4">
            <QuickActionButton icon={<Clock size={24} />} label="Repetir Último Pedido" href="/menu/ultimo" />
            <QuickActionButton icon={<Star size={24} />} label="Mis Favoritos" href="/favoritos" />
            <QuickActionButton icon={<History size={24} />} label="Reservas Activas" href="/reservas" />
            <QuickActionButton icon={<ShoppingBag size={24} />} label="Pedidos Activos" href="/pedidos" />
          </div>
        </div>
      </main>

      {/* Navigation */}
      <nav className="sticky bottom-0 bg-white border-t border-gray-200 py-2 px-6 flex justify-around items-center">
        <NavButton icon={<Calendar size={24} />} label="Reservar" href="/reservar" />
        <NavButton icon={<ShoppingBag size={24} />} label="Pedir" href="/menu" />
        <NavButton icon={<Star size={24} />} label="Favoritos" href="/favoritos" />
        <NotificationBadge />
      </nav>
      {/* Añadir el componente PromotionNotification justo antes del cierre del div principal (antes de </div>) */}
      <PromotionNotification />
    </div>
  )
}

// Component for promotional cards
function PromoCard({ title, description, image, discount }) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          width={400}
          height={200}
          className="w-full h-40 object-cover"
        />
        <div className="absolute top-0 right-0 bg-red-600 text-white px-3 py-1 rounded-bl-lg font-bold">{discount}</div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
        <Button variant="link" className="p-0 mt-2 h-auto">
          Ver detalles <ChevronRight size={16} className="ml-1" />
        </Button>
      </CardContent>
    </Card>
  )
}

// Component for popular dishes
function PopularDishCard({ name, rating, image, price }) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-3">
        <div className="flex flex-col space-y-2">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            width={120}
            height={80}
            className="w-full h-20 object-cover rounded-lg"
          />
          <div className="space-y-1">
            <h3 className="font-bold text-sm leading-tight">{name}</h3>
            <div className="flex items-center text-yellow-500">
              <Star size={14} fill="currentColor" />
              <span className="ml-1 text-xs font-medium">{rating}</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="font-bold text-blue-900 text-sm">{price}</p>
              <Button size="sm" className="h-7 px-3 text-xs">
                Ordenar
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Component for history items
function HistoryCard({ type, date, details, status }) {
  const isReservation = type === "Reserva"
  const statusColor = status === "Confirmada" || status === "Entregado" ? "text-green-600" : "text-orange-600"

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center">
              {isReservation ? <Calendar size={16} className="mr-2" /> : <ShoppingBag size={16} className="mr-2" />}
              <span className="font-semibold">{type}</span>
            </div>
            <p className="text-sm text-gray-500">{date}</p>
            <p className="mt-1">{details}</p>
          </div>
          <div>
            <span className={`text-sm font-medium ${statusColor}`}>{status}</span>
          </div>
        </div>
        <div className="flex justify-end mt-2">
          <Button variant="outline" size="sm">
            {isReservation ? "Ver Reserva" : "Ver Pedido"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

// Component for quick action buttons
function QuickActionButton({ icon, label, href }) {
  return (
    <Link href={href}>
      <Button variant="outline" className="w-full h-16 flex flex-col items-center justify-center gap-1">
        {icon}
        <span className="text-sm">{label}</span>
      </Button>
    </Link>
  )
}

// Component for navigation buttons
function NavButton({ icon, label, href }) {
  return (
    <Link href={href} className="flex flex-col items-center">
      <div className="text-blue-900">{icon}</div>
      <span className="text-xs mt-1">{label}</span>
    </Link>
  )
}

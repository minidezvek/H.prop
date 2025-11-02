"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Heart, AlertTriangle, Bell, Utensils } from "lucide-react"

export default function UserPreferences() {
  const [preferences, setPreferences] = useState({
    notifications: {
      promotions: true,
      reservations: true,
      orders: true,
    },
    dietary: {
      vegetarian: false,
      vegan: false,
      glutenFree: false,
      lactoseFree: false,
    },
    allergies: "",
    favorites: ["Ceviche Clásico", "Pulpo al Olivo", "Arroz con Mariscos"],
  })

  const handleNotificationChange = (key, value) => {
    setPreferences({
      ...preferences,
      notifications: {
        ...preferences.notifications,
        [key]: value,
      },
    })
  }

  const handleDietaryChange = (key, value) => {
    setPreferences({
      ...preferences,
      dietary: {
        ...preferences.dietary,
        [key]: value,
      },
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center mb-4">
            <Bell size={20} className="mr-2 text-blue-600" />
            <h3 className="font-medium text-lg">Notificaciones</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="promo-notifications">Promociones y ofertas</Label>
              <Switch
                id="promo-notifications"
                checked={preferences.notifications.promotions}
                onCheckedChange={(value) => handleNotificationChange("promotions", value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="reservation-notifications">Recordatorios de reservas</Label>
              <Switch
                id="reservation-notifications"
                checked={preferences.notifications.reservations}
                onCheckedChange={(value) => handleNotificationChange("reservations", value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="order-notifications">Estado de pedidos</Label>
              <Switch
                id="order-notifications"
                checked={preferences.notifications.orders}
                onCheckedChange={(value) => handleNotificationChange("orders", value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center mb-4">
            <Utensils size={20} className="mr-2 text-blue-600" />
            <h3 className="font-medium text-lg">Preferencias Dietéticas</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="vegetarian">Vegetariano</Label>
              <Switch
                id="vegetarian"
                checked={preferences.dietary.vegetarian}
                onCheckedChange={(value) => handleDietaryChange("vegetarian", value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="vegan">Vegano</Label>
              <Switch
                id="vegan"
                checked={preferences.dietary.vegan}
                onCheckedChange={(value) => handleDietaryChange("vegan", value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="gluten-free">Sin gluten</Label>
              <Switch
                id="gluten-free"
                checked={preferences.dietary.glutenFree}
                onCheckedChange={(value) => handleDietaryChange("glutenFree", value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="lactose-free">Sin lactosa</Label>
              <Switch
                id="lactose-free"
                checked={preferences.dietary.lactoseFree}
                onCheckedChange={(value) => handleDietaryChange("lactoseFree", value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center mb-4">
            <AlertTriangle size={20} className="mr-2 text-red-600" />
            <h3 className="font-medium text-lg">Alergias e Intolerancias</h3>
          </div>

          <Textarea
            placeholder="Describe cualquier alergia o intolerancia alimentaria..."
            value={preferences.allergies}
            onChange={(e) => setPreferences({ ...preferences, allergies: e.target.value })}
            className="mb-4"
          />

          <p className="text-sm text-gray-600">
            Esta información será compartida con la cocina para garantizar tu seguridad.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center mb-4">
            <Heart size={20} className="mr-2 text-red-600" />
            <h3 className="font-medium text-lg">Platos Favoritos</h3>
          </div>

          <div className="space-y-2">
            {preferences.favorites.map((favorite, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span>{favorite}</span>
                <Button variant="ghost" size="sm" className="text-red-500">
                  Quitar
                </Button>
              </div>
            ))}
          </div>

          <Button variant="outline" className="w-full mt-4">
            Agregar Favorito
          </Button>
        </CardContent>
      </Card>

      <Button className="w-full">Guardar Preferencias</Button>
    </div>
  )
}

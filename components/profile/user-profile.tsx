"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Edit, Save, X } from "lucide-react"
import Image from "next/image"

export default function UserProfile() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: "Carlos Mendoza",
    email: "carlos.mendoza@email.com",
    phone: "+51 987 654 321",
    birthday: "1985-03-15",
  })

  const handleSave = () => {
    // Here you would typically save to your backend
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <Image
                src="/placeholder.svg?height=80&width=80"
                alt="Foto de perfil"
                width={80}
                height={80}
                className="rounded-full mr-4"
              />
              <div>
                <h2 className="text-xl font-bold">{profile.name}</h2>
                <p className="text-gray-600">Cliente desde Enero 2024</p>
              </div>
            </div>
            <Button variant="outline" size="icon" onClick={() => setIsEditing(!isEditing)}>
              {isEditing ? <X size={20} /> : <Edit size={20} />}
            </Button>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Nombre completo</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                disabled={!isEditing}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                disabled={!isEditing}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="phone">Teléfono</Label>
              <Input
                id="phone"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                disabled={!isEditing}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="birthday">Fecha de nacimiento</Label>
              <Input
                id="birthday"
                type="date"
                value={profile.birthday}
                onChange={(e) => setProfile({ ...profile, birthday: e.target.value })}
                disabled={!isEditing}
                className="mt-1"
              />
            </div>
          </div>

          {isEditing && (
            <div className="flex space-x-2 mt-6">
              <Button onClick={handleSave} className="flex-1">
                <Save size={16} className="mr-2" />
                Guardar
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)} className="flex-1">
                Cancelar
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <h3 className="font-medium text-lg mb-4">Estadísticas</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">24</p>
              <p className="text-sm text-gray-600">Pedidos realizados</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">12</p>
              <p className="text-sm text-gray-600">Reservas confirmadas</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">4.8</p>
              <p className="text-sm text-gray-600">Valoración promedio</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">S/. 1,240</p>
              <p className="text-sm text-gray-600">Total gastado</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

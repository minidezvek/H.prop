"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Gift, Star, Trophy, Zap } from "lucide-react"

export default function RewardsProgram() {
  // Mock rewards data
  const currentPoints = 1250
  const nextRewardPoints = 1500
  const progressPercentage = (currentPoints / nextRewardPoints) * 100

  const availableRewards = [
    {
      id: 1,
      name: "Entrada Gratis",
      points: 500,
      description: "Cualquier entrada de la carta",
      available: true,
    },
    {
      id: 2,
      name: "20% de Descuento",
      points: 800,
      description: "En tu próximo pedido",
      available: true,
    },
    {
      id: 3,
      name: "Plato Principal Gratis",
      points: 1200,
      description: "Cualquier plato principal",
      available: true,
    },
    {
      id: 4,
      name: "Cena para Dos",
      points: 2000,
      description: "Menú completo para 2 personas",
      available: false,
    },
  ]

  const recentActivity = [
    { date: "2025-06-05", action: "Pedido completado", points: 83 },
    { date: "2025-06-03", action: "Reserva confirmada", points: 50 },
    { date: "2025-05-28", action: "Pedido completado", points: 65 },
    { date: "2025-05-25", action: "Valoración 5 estrellas", points: 25 },
  ]

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold">{currentPoints.toLocaleString()}</h2>
              <p className="text-blue-100">Puntos Kraken</p>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              <Trophy size={32} />
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Progreso al siguiente nivel</span>
              <span>{nextRewardPoints - currentPoints} puntos restantes</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>

          <div className="flex items-center">
            <Star size={16} className="mr-2" />
            <span className="text-sm">Nivel: Cliente VIP</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center mb-4">
            <Gift size={20} className="mr-2 text-blue-600" />
            <h3 className="font-medium text-lg">Recompensas Disponibles</h3>
          </div>

          <div className="space-y-4">
            {availableRewards.map((reward) => (
              <div
                key={reward.id}
                className={`p-4 border rounded-lg ${
                  reward.available ? "border-blue-200 bg-blue-50" : "border-gray-200 bg-gray-50"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium">{reward.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{reward.description}</p>
                    <div className="flex items-center">
                      <Zap size={14} className="mr-1 text-yellow-500" />
                      <span className="text-sm font-medium">{reward.points} puntos</span>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    disabled={!reward.available || currentPoints < reward.points}
                    variant={reward.available && currentPoints >= reward.points ? "default" : "outline"}
                  >
                    {currentPoints >= reward.points ? "Canjear" : "Insuficiente"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <h3 className="font-medium text-lg mb-4">Actividad Reciente</h3>

          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
              >
                <div>
                  <p className="font-medium text-sm">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.date}</p>
                </div>
                <div className="flex items-center text-green-600">
                  <span className="text-sm font-medium">+{activity.points}</span>
                  <Zap size={14} className="ml-1" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <h3 className="font-medium text-lg mb-4">¿Cómo ganar puntos?</h3>

          <div className="space-y-3">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-sm font-bold text-blue-600">1</span>
              </div>
              <div>
                <p className="font-medium text-sm">Por cada sol gastado</p>
                <p className="text-xs text-gray-500">Gana 1 punto por cada S/. 1.00</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-sm font-bold text-blue-600">50</span>
              </div>
              <div>
                <p className="font-medium text-sm">Por reserva confirmada</p>
                <p className="text-xs text-gray-500">Bonus por cada reserva que cumplas</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-sm font-bold text-blue-600">25</span>
              </div>
              <div>
                <p className="font-medium text-sm">Por valoración 5 estrellas</p>
                <p className="text-xs text-gray-500">Comparte tu experiencia</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

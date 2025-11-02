"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock } from "lucide-react"

export default function QuickFlashPromo() {
  const [timeLeft, setTimeLeft] = useState(3600) // 1 hour in seconds
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer)
          return 0
        }
        return prevTime - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!isVisible) return null

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <Card className="mb-6 bg-gradient-to-r from-yellow-50 to-orange-50 border-orange-200">
      <CardContent className="p-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-bold text-orange-800">¡QuickFlash! Solo por hoy</h3>
            <p className="text-sm text-gray-700">20% de descuento en todos los platos marinos</p>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center text-orange-800 mb-2">
              <Clock size={16} className="mr-1" />
              <span className="font-mono font-bold">
                {minutes.toString().padStart(2, "0")}:{seconds.toString().padStart(2, "0")}
              </span>
            </div>
            <Button size="sm" className="bg-orange-600 hover:bg-orange-700" onClick={() => setIsVisible(false)}>
              Aprovechar
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

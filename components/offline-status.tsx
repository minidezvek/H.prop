"use client"

import { useState, useEffect } from "react"
import { Wifi, WifiOff } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function OfflineStatus() {
  const [isOnline, setIsOnline] = useState(true)
  const [showAlert, setShowAlert] = useState(false)

  useEffect(() => {
    // Verificar el estado inicial
    setIsOnline(navigator.onLine)

    // Configurar event listeners para cambios en la conexión
    const handleOnline = () => {
      setIsOnline(true)
      setShowAlert(true)
      setTimeout(() => setShowAlert(false), 3000)
    }

    const handleOffline = () => {
      setIsOnline(false)
      setShowAlert(true)
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  if (!showAlert) return null

  return (
    <div className="fixed bottom-20 left-0 right-0 z-50 px-4">
      <Alert
        className={`${isOnline ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"} animate-fade-in-up`}
      >
        {isOnline ? <Wifi className="h-4 w-4 text-green-600" /> : <WifiOff className="h-4 w-4 text-amber-600" />}
        <AlertTitle className={isOnline ? "text-green-800" : "text-amber-800"}>
          {isOnline ? "Conexión restablecida" : "Modo sin conexión"}
        </AlertTitle>
        <AlertDescription className={isOnline ? "text-green-700" : "text-amber-700"}>
          {isOnline
            ? "Tu conexión a internet ha sido restablecida. Todos los datos se están sincronizando."
            : "Estás en modo sin conexión. Algunas funciones pueden estar limitadas."}
        </AlertDescription>
      </Alert>
    </div>
  )
}

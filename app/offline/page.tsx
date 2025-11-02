"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { WifiOff, Home, RefreshCw } from "lucide-react"
import Link from "next/link"

export default function OfflinePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <main className="flex-grow container mx-auto px-4 py-12 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 pb-6 text-center">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <WifiOff className="h-8 w-8 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Sin conexión a Internet</h2>
            <p className="text-gray-600 mb-6">
              No se pudo conectar al servidor. Estás navegando en modo sin conexión con funcionalidad limitada.
            </p>

            <div className="space-y-4">
              <p className="text-sm text-gray-500">
                Puedes acceder a contenido previamente cargado y realizar algunas acciones que se sincronizarán cuando
                vuelvas a estar en línea.
              </p>

              <div className="flex flex-col space-y-2">
                <Button asChild>
                  <Link href="/">
                    <Home className="mr-2 h-4 w-4" />
                    Ir a la página principal
                  </Link>
                </Button>
                <Button variant="outline" onClick={() => window.location.reload()}>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Intentar reconectar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

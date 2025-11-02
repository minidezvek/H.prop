import type React from "react"
import { Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface GoogleCalendarIntegrationProps {
  isInitialized: boolean
  isLoading: boolean
}

const GoogleCalendarIntegration: React.FC<GoogleCalendarIntegrationProps> = ({ isInitialized, isLoading }) => {
  if (!isInitialized && !isLoading) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Sincronización con Google Calendar
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-semibold mb-2">Función en Desarrollo</h3>
            <p className="text-sm text-muted-foreground mb-4">
              La integración con Google Calendar estará disponible próximamente.
            </p>
            <p className="text-xs text-muted-foreground">
              En la versión completa podrás sincronizar automáticamente tus reservas con tu calendario personal.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return <div>{/* Google Calendar Integration Component */}</div>
}

export default GoogleCalendarIntegration

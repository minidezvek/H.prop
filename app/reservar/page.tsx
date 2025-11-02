import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, CalendarCheck, Clock, Users, CalendarPlus } from "lucide-react"
import Link from "next/link"
import ReservationTables from "@/components/reservation/tables"
import ReservationTime from "@/components/reservation/time-selector"
import ReservationGuests from "@/components/reservation/guests-selector"
import ReservationConfirmation from "@/components/reservation/confirmation"
import GoogleCalendarIntegration from "@/components/google-calendar-integration"
import { Calendar } from "@/components/ui/calendar"

// Componente wrapper para manejar errores de Google Calendar
function GoogleCalendarWrapper() {
  try {
    // Pasar las props necesarias
    return <GoogleCalendarIntegration isInitialized={false} isLoading={false} />
  } catch (error) {
    console.error("Error loading Google Calendar integration:", error)
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="p-6 text-center">
          <CalendarComponent className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">Sincronización con calendario no disponible</p>
        </CardContent>
      </Card>
    )
  }
}

export default function ReservarPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <ChevronLeft size={24} className="mr-2" />
            <span className="text-lg font-medium">Reservar Mesa</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-6">
        <Tabs defaultValue="fecha" className="w-full">
          <TabsList className="grid grid-cols-4 mb-6">
            <TabsTrigger value="fecha" className="flex flex-col items-center py-2">
              <CalendarCheck size={20} />
              <span className="mt-1 text-xs">Fecha</span>
            </TabsTrigger>
            <TabsTrigger value="hora" className="flex flex-col items-center py-2">
              <Clock size={20} />
              <span className="mt-1 text-xs">Hora</span>
            </TabsTrigger>
            <TabsTrigger value="personas" className="flex flex-col items-center py-2">
              <Users size={20} />
              <span className="mt-1 text-xs">Personas</span>
            </TabsTrigger>
            <TabsTrigger value="confirmar" className="flex flex-col items-center py-2">
              <CalendarPlus size={20} />
              <span className="mt-1 text-xs">Confirmar</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="fecha" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Calendario */}
              <Card>
                <CardContent className="pt-6">
                  <Calendar mode="single" className="mx-auto" />
                </CardContent>
              </Card>

              {/* Panel de información */}
              <div className="space-y-4">
                {/* Disponibilidad */}
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-4 flex items-center">
                      <CalendarCheck className="mr-2 h-5 w-5 text-blue-600" />
                      Disponibilidad
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                        <div>
                          <p className="font-medium text-green-800">Hoy</p>
                          <p className="text-sm text-green-600">Alta disponibilidad</p>
                        </div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                        <div>
                          <p className="font-medium text-yellow-800">Mañana</p>
                          <p className="text-sm text-yellow-600">Disponibilidad media</p>
                        </div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                        <div>
                          <p className="font-medium text-red-800">Fin de semana</p>
                          <p className="text-sm text-red-600">Poca disponibilidad</p>
                        </div>
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Eventos especiales */}
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-4 flex items-center">
                      <Users className="mr-2 h-5 w-5 text-purple-600" />
                      Eventos Especiales
                    </h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <p className="font-medium text-purple-800">Viernes - Música en Vivo</p>
                        <p className="text-sm text-purple-600">Banda local desde las 8:00 PM</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="font-medium text-blue-800">Sábado - Noche de Cócteles</p>
                        <p className="text-sm text-blue-600">2x1 en cócteles de la casa</p>
                      </div>
                      <div className="p-3 bg-orange-50 rounded-lg">
                        <p className="font-medium text-orange-800">Domingo - Brunch Especial</p>
                        <p className="text-sm text-orange-600">Menú especial 11:00 AM - 3:00 PM</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Tips útiles */}
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-4 flex items-center">
                      <Clock className="mr-2 h-5 w-5 text-green-600" />
                      Tips de Reserva
                    </h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <p>Reserva con 2 días de anticipación para mejores opciones</p>
                      </div>
                      <div className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <p>Los horarios de 2:00-4:00 PM otorgan 100 puntos extra</p>
                      </div>
                      <div className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <p>Grupos de 8+ personas: recomendamos Zona VIP</p>
                      </div>
                      <div className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <p>Cancela hasta 2 horas antes sin penalización</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="flex justify-end">
              <Button>Continuar</Button>
            </div>
          </TabsContent>

          <TabsContent value="hora" className="space-y-4">
            <ReservationTime />
            <div className="flex justify-end">
              <Button>Continuar</Button>
            </div>
          </TabsContent>

          <TabsContent value="personas" className="space-y-4">
            <ReservationGuests />
            <ReservationTables />
            <div className="flex justify-end">
              <Button>Continuar</Button>
            </div>
          </TabsContent>

          <TabsContent value="confirmar" className="space-y-4">
            <ReservationConfirmation />
            {/* Añadir el componente de Google Calendar aquí */}
            <GoogleCalendarWrapper />
          </TabsContent>
        </Tabs>
      </main>

      {/* Navigation */}
      <nav className="sticky bottom-0 bg-white border-t border-gray-200 py-2 px-6 flex justify-around items-center">
        <NavButton icon={<CalendarCheck size={24} />} label="Reservar" href="/reservar" active />
        <NavButton icon={<Clock size={24} />} label="Pedir" href="/menu" />
        <NavButton icon={<Users size={24} />} label="Favoritos" href="/favoritos" />
        <NavButton icon={<CalendarPlus size={24} />} label="Historial" href="/perfil" />
      </nav>
    </div>
  )
}

// Component for navigation buttons
function NavButton({ icon, label, href, active = false }) {
  return (
    <Link href={href} className="flex flex-col items-center">
      <div className={active ? "text-blue-600" : "text-blue-900"}>{icon}</div>
      <span className={`text-xs mt-1 ${active ? "text-blue-600 font-medium" : ""}`}>{label}</span>
    </Link>
  )
}

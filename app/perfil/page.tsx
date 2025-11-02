import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, User, Settings, History, Star, Gift, Bell, Calendar, Share2 } from "lucide-react"
import Link from "next/link"
import UserProfile from "@/components/profile/user-profile"
import UserHistory from "@/components/profile/user-history"
import UserPreferences from "@/components/profile/user-preferences"
import RewardsProgram from "@/components/profile/rewards-program"
import NotificationManager from "@/components/notification-manager"
import SharedReservationsList from "@/components/shared-reservations-list"

export default function PerfilPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <ChevronLeft size={24} className="mr-2" />
            <span className="text-lg font-medium">Mi Perfil</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Link href="/contactos">
              <Button variant="ghost" size="icon" title="Gestionar contactos">
                <Share2 size={20} />
              </Button>
            </Link>
            <Link href="/calendario">
              <Button variant="ghost" size="icon" title="Configurar calendario">
                <Calendar size={20} />
              </Button>
            </Link>
            <Button variant="ghost" size="icon">
              <Settings size={20} />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-6">
        <Tabs defaultValue="perfil" className="w-full">
          <TabsList className="grid grid-cols-6 mb-6">
            <TabsTrigger value="perfil" className="flex flex-col items-center py-2">
              <User size={20} />
              <span className="mt-1 text-xs">Perfil</span>
            </TabsTrigger>
            <TabsTrigger value="historial" className="flex flex-col items-center py-2">
              <History size={20} />
              <span className="mt-1 text-xs">Historial</span>
            </TabsTrigger>
            <TabsTrigger value="compartidas" className="flex flex-col items-center py-2">
              <Share2 size={20} />
              <span className="mt-1 text-xs">Compartidas</span>
            </TabsTrigger>
            <TabsTrigger value="preferencias" className="flex flex-col items-center py-2">
              <Star size={20} />
              <span className="mt-1 text-xs">Preferencias</span>
            </TabsTrigger>
            <TabsTrigger value="recompensas" className="flex flex-col items-center py-2">
              <Gift size={20} />
              <span className="mt-1 text-xs">Puntos</span>
            </TabsTrigger>
            <TabsTrigger value="notificaciones" className="flex flex-col items-center py-2">
              <Bell size={20} />
              <span className="mt-1 text-xs">Notificaciones</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="perfil">
            <UserProfile />
          </TabsContent>

          <TabsContent value="historial">
            <UserHistory />
          </TabsContent>

          <TabsContent value="compartidas">
            <SharedReservationsList />
          </TabsContent>

          <TabsContent value="preferencias">
            <UserPreferences />
          </TabsContent>

          <TabsContent value="recompensas">
            <RewardsProgram />
          </TabsContent>

          <TabsContent value="notificaciones">
            <NotificationManager />
          </TabsContent>
        </Tabs>
      </main>

      {/* Navigation */}
      <nav className="sticky bottom-0 bg-white border-t border-gray-200 py-2 px-6 flex justify-around items-center">
        <NavButton icon={<User size={24} />} label="Perfil" href="/perfil" active />
        <NavButton icon={<History size={24} />} label="Historial" href="/historial" />
        <NavButton icon={<Star size={24} />} label="Favoritos" href="/favoritos" />
        <NavButton icon={<Bell size={24} />} label="Notificaciones" href="/notificaciones" />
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

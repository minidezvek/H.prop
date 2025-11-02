import { ChevronLeft, Users } from "lucide-react"
import Link from "next/link"
import ContactsManager from "@/components/contacts-manager"

export default function ContactosPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/perfil" className="flex items-center">
            <ChevronLeft size={24} className="mr-2" />
            <span className="text-lg font-medium">Contactos y Grupos</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-6">
        <ContactsManager />
      </main>

      {/* Navigation */}
      <nav className="sticky bottom-0 bg-white border-t border-gray-200 py-2 px-6 flex justify-around items-center">
        <NavButton icon={<Users size={24} />} label="Contactos" href="/contactos" active />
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

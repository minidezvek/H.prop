import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import ChatMessages from "@/components/chat/messages"
import ChatInput from "@/components/chat/input"

export default function ChatPage() {
  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <ChevronLeft size={24} className="mr-2" />
            <span className="text-lg font-medium">Atención al Cliente</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-6 overflow-y-auto">
        <ChatMessages />
      </main>

      {/* Chat Input */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4">
        <ChatInput />
      </div>
    </div>
  )
}

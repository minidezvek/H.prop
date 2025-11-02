"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Send, PaperclipIcon, Smile } from "lucide-react"

export default function ChatInput() {
  const [message, setMessage] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      // Here you would typically send the message to your backend
      console.log("Sending message:", message)
      setMessage("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center space-x-2">
      <Button type="button" variant="ghost" size="icon">
        <PaperclipIcon size={20} />
      </Button>
      <div className="flex-grow relative">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Escribe un mensaje..."
          className="w-full p-3 pr-10 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 transform -translate-y-1/2"
        >
          <Smile size={20} />
        </Button>
      </div>
      <Button type="submit" size="icon" disabled={!message.trim()}>
        <Send size={20} />
      </Button>
    </form>
  )
}

"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export default function ChatMessages() {
  const messagesEndRef = useRef(null)

  // Mock messages data
  const messages = [
    {
      id: 1,
      sender: "system",
      text: "¡Bienvenido a Kraken! ¿En qué podemos ayudarte hoy?",
      time: "10:30",
    },
    {
      id: 2,
      sender: "user",
      text: "Hola, tengo una pregunta sobre mi reserva para hoy",
      time: "10:31",
    },
    {
      id: 3,
      sender: "system",
      text: "Claro, puedo ayudarte con eso. ¿Podrías proporcionarme tu nombre o el número de reserva?",
      time: "10:31",
    },
    {
      id: 4,
      sender: "user",
      text: "Mi nombre es Carlos Mendoza, reservé para 4 personas a las 8:00 PM",
      time: "10:32",
    },
    {
      id: 5,
      sender: "system",
      text: "Gracias Carlos. Veo tu reserva para hoy a las 8:00 PM para 4 personas en la mesa 6. ¿En qué puedo ayudarte específicamente?",
      time: "10:33",
    },
    {
      id: 6,
      sender: "user",
      text: "¿Sería posible cambiar a las 8:30 PM?",
      time: "10:34",
    },
    {
      id: 7,
      sender: "system",
      text: "Déjame verificar la disponibilidad para las 8:30 PM...",
      time: "10:34",
    },
    {
      id: 8,
      sender: "system",
      text: "Buenas noticias, Carlos. He modificado tu reserva para las 8:30 PM. Te hemos enviado un correo electrónico con la confirmación actualizada. ¿Hay algo más en lo que pueda ayudarte?",
      time: "10:35",
    },
  ]

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
          <div
            className={`max-w-[80%] rounded-lg p-3 ${
              message.sender === "user"
                ? "bg-blue-600 text-white rounded-br-none"
                : "bg-gray-100 text-gray-800 rounded-bl-none"
            }`}
          >
            {message.sender === "system" && (
              <div className="flex items-center mb-2">
                <Image
                  src="/placeholder.svg?height=24&width=24"
                  alt="Kraken"
                  width={24}
                  height={24}
                  className="rounded-full mr-2"
                />
                <span className="font-medium text-sm">Soporte Kraken</span>
              </div>
            )}
            <p>{message.text}</p>
            <p className={`text-xs mt-1 text-right ${message.sender === "user" ? "text-blue-100" : "text-gray-500"}`}>
              {message.time}
            </p>
          </div>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  )
}

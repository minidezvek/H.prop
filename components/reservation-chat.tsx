"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  MessageCircle,
  Send,
  Smile,
  Plus,
  Clock,
  Users,
  BarChart3,
  Reply,
  MoreHorizontal,
  Check,
  CheckCheck,
  Utensils,
} from "lucide-react"
import { useChat } from "@/hooks/use-chat"
import type { ChatMessage } from "@/lib/chat-service"
import Image from "next/image"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface ReservationChatProps {
  sharedReservationId: string
  currentUserId: string
  currentUserName: string
  reservationDetails: {
    date: string
    time: string
    guests: number
    table: string
  }
}

export default function ReservationChat({
  sharedReservationId,
  currentUserId,
  currentUserName,
  reservationDetails,
}: ReservationChatProps) {
  const {
    chatRoom,
    isLoading,
    unreadCount,
    typingParticipants,
    initializeChat,
    sendTextMessage,
    shareMenuItem,
    suggestTimeChange,
    createPoll,
    addReaction,
    vote,
    handleTyping,
  } = useChat(sharedReservationId, currentUserId, currentUserName)

  const [message, setMessage] = useState("")
  const [replyTo, setReplyTo] = useState<string | null>(null)
  const [showMenuDialog, setShowMenuDialog] = useState(false)
  const [showTimeDialog, setShowTimeDialog] = useState(false)
  const [showPollDialog, setShowPollDialog] = useState(false)
  const [selectedMenuItem, setSelectedMenuItem] = useState<any>(null)
  const [menuMessage, setMenuMessage] = useState("")
  const [suggestedTime, setSuggestedTime] = useState("")
  const [timeReason, setTimeReason] = useState("")
  const [pollQuestion, setPollQuestion] = useState("")
  const [pollOptions, setPollOptions] = useState(["", ""])

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Inicializar chat si no existe
  useEffect(() => {
    if (!chatRoom && !isLoading) {
      initializeChat()
    }
  }, [chatRoom, isLoading, initializeChat])

  // Scroll automático al final
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [chatRoom?.messages])

  const handleSendMessage = () => {
    if (message.trim()) {
      sendTextMessage(message, replyTo || undefined)
      setMessage("")
      setReplyTo(null)
      inputRef.current?.focus()
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value)
    handleTyping()
  }

  const handleShareMenuItem = () => {
    if (selectedMenuItem && menuMessage.trim()) {
      shareMenuItem(selectedMenuItem, menuMessage)
      setSelectedMenuItem(null)
      setMenuMessage("")
      setShowMenuDialog(false)
    }
  }

  const handleSuggestTime = () => {
    if (suggestedTime) {
      suggestTimeChange(reservationDetails.time, suggestedTime, timeReason || undefined)
      setSuggestedTime("")
      setTimeReason("")
      setShowTimeDialog(false)
    }
  }

  const handleCreatePoll = () => {
    const validOptions = pollOptions.filter((opt) => opt.trim())
    if (pollQuestion.trim() && validOptions.length >= 2) {
      createPoll(pollQuestion, validOptions)
      setPollQuestion("")
      setPollOptions(["", ""])
      setShowPollDialog(false)
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
  }

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
      return "Hoy"
    } else if (diffDays === 1) {
      return "Ayer"
    } else {
      return date.toLocaleDateString("es-ES", { day: "numeric", month: "short" })
    }
  }

  const getReplyMessage = (messageId: string) => {
    return chatRoom?.messages.find((msg) => msg.id === messageId)
  }

  const renderMessage = (msg: ChatMessage) => {
    const isOwn = msg.senderId === currentUserId
    const isSystem = msg.senderId === "system"
    const replyMessage = msg.replyTo ? getReplyMessage(msg.replyTo) : null

    return (
      <div key={msg.id} className={`flex ${isOwn ? "justify-end" : "justify-start"} mb-4`}>
        <div className={`max-w-[80%] ${isSystem ? "w-full" : ""}`}>
          {/* Mensaje de respuesta */}
          {replyMessage && (
            <div className="mb-2 p-2 bg-gray-100 rounded-lg border-l-4 border-blue-500 text-sm">
              <p className="font-medium text-gray-600">{replyMessage.senderName}</p>
              <p className="text-gray-500 truncate">{replyMessage.content}</p>
            </div>
          )}

          <div
            className={`rounded-lg p-3 ${
              isSystem
                ? "bg-gray-100 text-gray-600 text-center text-sm"
                : isOwn
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-gray-200"
            }`}
          >
            {!isSystem && !isOwn && <p className="text-xs font-medium mb-1 text-gray-500">{msg.senderName}</p>}

            {/* Contenido según tipo de mensaje */}
            {msg.type === "text" && <p>{msg.content}</p>}

            {msg.type === "menu_item" && msg.metadata?.menuItem && (
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <Image
                    src={msg.metadata.menuItem.image || "/placeholder.svg"}
                    alt={msg.metadata.menuItem.name}
                    width={50}
                    height={50}
                    className="rounded-lg"
                  />
                  <div>
                    <p className="font-medium">{msg.metadata.menuItem.name}</p>
                    <p className="text-sm opacity-75">S/. {msg.metadata.menuItem.price.toFixed(2)}</p>
                  </div>
                </div>
                <p className="text-sm">{msg.content}</p>
              </div>
            )}

            {msg.type === "time_suggestion" && msg.metadata?.timeSuggestion && (
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span className="font-medium">Cambio de horario sugerido</span>
                </div>
                <div className="text-sm">
                  <p>
                    <span className="line-through opacity-75">{msg.metadata.timeSuggestion.originalTime}</span> →{" "}
                    <span className="font-medium">{msg.metadata.timeSuggestion.suggestedTime}</span>
                  </p>
                  {msg.metadata.timeSuggestion.reason && (
                    <p className="mt-1 opacity-75">{msg.metadata.timeSuggestion.reason}</p>
                  )}
                </div>
              </div>
            )}

            {msg.type === "poll" && msg.metadata?.poll && (
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-4 w-4" />
                  <span className="font-medium">Encuesta</span>
                </div>
                <p className="font-medium">{msg.metadata.poll.question}</p>
                <div className="space-y-2">
                  {msg.metadata.poll.options.map((option, index) => {
                    const votes = Object.values(msg.metadata!.poll!.votes).filter((v) => v === index.toString()).length
                    const hasVoted = msg.metadata!.poll!.votes[currentUserId] === index.toString()
                    const totalVotes = Object.keys(msg.metadata!.poll!.votes).length

                    return (
                      <div key={index} className="space-y-1">
                        <Button
                          variant={hasVoted ? "default" : "outline"}
                          size="sm"
                          className="w-full justify-start"
                          onClick={() => vote(msg.id, index.toString())}
                        >
                          {option}
                          {votes > 0 && <Badge className="ml-auto">{votes}</Badge>}
                        </Button>
                        {totalVotes > 0 && (
                          <div className="w-full bg-gray-200 rounded-full h-1">
                            <div
                              className="bg-blue-600 h-1 rounded-full transition-all"
                              style={{ width: `${(votes / totalVotes) * 100}%` }}
                            />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Reacciones */}
            {msg.reactions && Object.keys(msg.reactions).length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {Object.entries(msg.reactions).map(([emoji, users]) => (
                  <Button
                    key={emoji}
                    variant="ghost"
                    size="sm"
                    className="h-6 px-2 text-xs"
                    onClick={() => addReaction(msg.id, emoji)}
                  >
                    {emoji} {users.length}
                  </Button>
                ))}
              </div>
            )}

            {/* Información del mensaje */}
            {!isSystem && (
              <div className="flex items-center justify-between mt-2 text-xs opacity-75">
                <span>{formatTime(msg.timestamp)}</span>
                <div className="flex items-center space-x-1">
                  {isOwn && (
                    <>
                      {msg.readBy.length === 1 ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <CheckCheck className="h-3 w-3 text-blue-300" />
                      )}
                    </>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-4 w-4">
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => setReplyTo(msg.id)}>
                        <Reply className="h-4 w-4 mr-2" />
                        Responder
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => addReaction(msg.id, "👍")}>
                        <Smile className="h-4 w-4 mr-2" />
                        Reaccionar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <MessageCircle className="mx-auto h-12 w-12 text-gray-300 mb-3" />
          <p className="text-gray-500">Cargando chat...</p>
        </CardContent>
      </Card>
    )
  }

  if (!chatRoom) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <MessageCircle className="mx-auto h-12 w-12 text-gray-300 mb-3" />
          <p className="text-gray-500">No se pudo cargar el chat</p>
          <Button onClick={initializeChat} className="mt-4">
            Crear Chat
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="flex flex-col h-[600px]">
      <CardHeader className="flex-shrink-0 border-b">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <MessageCircle className="mr-2 h-5 w-5 text-blue-600" />
            <span>Chat de la Reserva</span>
            {unreadCount > 0 && <Badge className="ml-2">{unreadCount}</Badge>}
          </div>
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span className="text-sm">{chatRoom.participants.length}</span>
          </div>
        </CardTitle>
        <div className="text-sm text-gray-500">
          {reservationDetails.date} • {reservationDetails.time} • {reservationDetails.table}
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatRoom.messages.map(renderMessage)}

        {/* Indicador de escritura */}
        {typingParticipants.length > 0 && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg p-3 text-sm text-gray-600">
              {typingParticipants.map((p) => p.name).join(", ")} está{typingParticipants.length > 1 ? "n" : ""}{" "}
              escribiendo...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </CardContent>

      {/* Mensaje de respuesta */}
      {replyTo && (
        <div className="px-4 py-2 bg-blue-50 border-t border-blue-200">
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <span className="font-medium">Respondiendo a:</span>
              <span className="ml-2 text-gray-600">{getReplyMessage(replyTo)?.content.substring(0, 50)}...</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setReplyTo(null)}>
              ✕
            </Button>
          </div>
        </div>
      )}

      {/* Input de mensaje */}
      <div className="flex-shrink-0 p-4 border-t">
        <div className="flex items-center space-x-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setShowMenuDialog(true)}>
                <Utensils className="h-4 w-4 mr-2" />
                Compartir plato
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setShowTimeDialog(true)}>
                <Clock className="h-4 w-4 mr-2" />
                Sugerir horario
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setShowPollDialog(true)}>
                <BarChart3 className="h-4 w-4 mr-2" />
                Crear encuesta
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Input
            ref={inputRef}
            value={message}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Escribe un mensaje..."
            className="flex-1"
          />

          <Button onClick={handleSendMessage} disabled={!message.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Dialog para compartir plato */}
      <Dialog open={showMenuDialog} onOpenChange={setShowMenuDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Compartir Plato del Menú</DialogTitle>
            <DialogDescription>Recomienda un plato a tus compañeros de mesa</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Seleccionar plato</Label>
              <Button
                variant="outline"
                className="w-full mt-2"
                onClick={() =>
                  setSelectedMenuItem({
                    id: 1,
                    name: "Ceviche Clásico",
                    price: 38,
                    image: "/placeholder.svg?height=60&width=60",
                  })
                }
              >
                {selectedMenuItem ? selectedMenuItem.name : "Seleccionar del menú"}
              </Button>
            </div>
            <div>
              <Label htmlFor="menu-message">Mensaje (opcional)</Label>
              <Textarea
                id="menu-message"
                value={menuMessage}
                onChange={(e) => setMenuMessage(e.target.value)}
                placeholder="¿Qué opinas de este plato?"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowMenuDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={handleShareMenuItem} disabled={!selectedMenuItem}>
              Compartir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog para sugerir horario */}
      <Dialog open={showTimeDialog} onOpenChange={setShowTimeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sugerir Cambio de Horario</DialogTitle>
            <DialogDescription>Propón un nuevo horario para la reserva</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="suggested-time">Nuevo horario</Label>
              <Input
                id="suggested-time"
                type="time"
                value={suggestedTime}
                onChange={(e) => setSuggestedTime(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="time-reason">Razón (opcional)</Label>
              <Input
                id="time-reason"
                value={timeReason}
                onChange={(e) => setTimeReason(e.target.value)}
                placeholder="¿Por qué sugieres este cambio?"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTimeDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSuggestTime} disabled={!suggestedTime}>
              Sugerir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog para crear encuesta */}
      <Dialog open={showPollDialog} onOpenChange={setShowPollDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear Encuesta</DialogTitle>
            <DialogDescription>Haz una pregunta al grupo para tomar decisiones</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="poll-question">Pregunta</Label>
              <Input
                id="poll-question"
                value={pollQuestion}
                onChange={(e) => setPollQuestion(e.target.value)}
                placeholder="¿Qué quieren decidir?"
              />
            </div>
            <div>
              <Label>Opciones</Label>
              {pollOptions.map((option, index) => (
                <Input
                  key={index}
                  value={option}
                  onChange={(e) => {
                    const newOptions = [...pollOptions]
                    newOptions[index] = e.target.value
                    setPollOptions(newOptions)
                  }}
                  placeholder={`Opción ${index + 1}`}
                  className="mt-2"
                />
              ))}
              <Button variant="outline" size="sm" className="mt-2" onClick={() => setPollOptions([...pollOptions, ""])}>
                Añadir opción
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPollDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreatePoll} disabled={!pollQuestion.trim()}>
              Crear Encuesta
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}

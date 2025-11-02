"use client"

// Tipos para el sistema de chat
export interface ChatMessage {
  id: string
  sharedReservationId: string
  senderId: string
  senderName: string
  senderAvatar?: string
  type: "text" | "system" | "menu_item" | "time_suggestion" | "poll" | "location"
  content: string
  metadata?: {
    menuItem?: {
      id: number
      name: string
      price: number
      image: string
    }
    timeSuggestion?: {
      originalTime: string
      suggestedTime: string
      reason?: string
    }
    poll?: {
      question: string
      options: string[]
      votes: Record<string, string> // userId -> optionIndex
    }
    location?: {
      name: string
      address: string
      coordinates?: { lat: number; lng: number }
    }
  }
  timestamp: string
  readBy: string[] // Array de userIds que han leído el mensaje
  reactions?: Record<string, string[]> // emoji -> array de userIds
  replyTo?: string // ID del mensaje al que responde
}

export interface ChatParticipant {
  id: string
  name: string
  email?: string
  avatar?: string
  isOnline: boolean
  lastSeen: string
  isTyping: boolean
  role: "host" | "guest"
}

export interface ChatRoom {
  id: string
  sharedReservationId: string
  participants: ChatParticipant[]
  messages: ChatMessage[]
  createdAt: string
  lastActivity: string
  isActive: boolean
}

// Obtener salas de chat
export function getChatRooms(): ChatRoom[] {
  try {
    const stored = localStorage.getItem("chat-rooms")
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error("Error obteniendo salas de chat:", error)
    return []
  }
}

// Guardar salas de chat
export function saveChatRooms(rooms: ChatRoom[]): void {
  try {
    localStorage.setItem("chat-rooms", JSON.stringify(rooms))
  } catch (error) {
    console.error("Error guardando salas de chat:", error)
  }
}

// Crear sala de chat para reserva compartida
export function createChatRoom(sharedReservationId: string, hostId: string, hostName: string): ChatRoom {
  const chatRoom: ChatRoom = {
    id: `chat_${sharedReservationId}`,
    sharedReservationId,
    participants: [
      {
        id: hostId,
        name: hostName,
        isOnline: true,
        lastSeen: new Date().toISOString(),
        isTyping: false,
        role: "host",
      },
    ],
    messages: [
      {
        id: `msg_${Date.now()}`,
        sharedReservationId,
        senderId: "system",
        senderName: "Sistema",
        type: "system",
        content: `${hostName} ha creado el chat para coordinar la reserva. ¡Bienvenidos!`,
        timestamp: new Date().toISOString(),
        readBy: [],
      },
    ],
    createdAt: new Date().toISOString(),
    lastActivity: new Date().toISOString(),
    isActive: true,
  }

  const rooms = getChatRooms()
  rooms.push(chatRoom)
  saveChatRooms(rooms)

  return chatRoom
}

// Obtener sala de chat por ID de reserva compartida
export function getChatRoomByReservationId(sharedReservationId: string): ChatRoom | null {
  const rooms = getChatRooms()
  return rooms.find((room) => room.sharedReservationId === sharedReservationId) || null
}

// Añadir participante a la sala de chat
export function addParticipantToChat(
  sharedReservationId: string,
  participant: Omit<ChatParticipant, "isOnline" | "lastSeen" | "isTyping">,
): boolean {
  try {
    const rooms = getChatRooms()
    const roomIndex = rooms.findIndex((room) => room.sharedReservationId === sharedReservationId)

    if (roomIndex === -1) return false

    const newParticipant: ChatParticipant = {
      ...participant,
      isOnline: true,
      lastSeen: new Date().toISOString(),
      isTyping: false,
    }

    // Verificar si el participante ya existe
    const existingParticipant = rooms[roomIndex].participants.find((p) => p.id === participant.id)
    if (existingParticipant) return true

    rooms[roomIndex].participants.push(newParticipant)

    // Añadir mensaje del sistema
    const systemMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      sharedReservationId,
      senderId: "system",
      senderName: "Sistema",
      type: "system",
      content: `${participant.name} se ha unido al chat`,
      timestamp: new Date().toISOString(),
      readBy: [],
    }

    rooms[roomIndex].messages.push(systemMessage)
    rooms[roomIndex].lastActivity = new Date().toISOString()

    saveChatRooms(rooms)
    return true
  } catch (error) {
    console.error("Error añadiendo participante:", error)
    return false
  }
}

// Enviar mensaje
export function sendMessage(
  sharedReservationId: string,
  senderId: string,
  senderName: string,
  type: ChatMessage["type"],
  content: string,
  metadata?: ChatMessage["metadata"],
  replyTo?: string,
): ChatMessage | null {
  try {
    const rooms = getChatRooms()
    const roomIndex = rooms.findIndex((room) => room.sharedReservationId === sharedReservationId)

    if (roomIndex === -1) return null

    const message: ChatMessage = {
      id: `msg_${Date.now()}_${Math.random()}`,
      sharedReservationId,
      senderId,
      senderName,
      type,
      content,
      metadata,
      timestamp: new Date().toISOString(),
      readBy: [senderId], // El remitente ya ha "leído" su propio mensaje
      replyTo,
    }

    rooms[roomIndex].messages.push(message)
    rooms[roomIndex].lastActivity = new Date().toISOString()

    saveChatRooms(rooms)
    return message
  } catch (error) {
    console.error("Error enviando mensaje:", error)
    return null
  }
}

// Marcar mensaje como leído
export function markMessageAsRead(sharedReservationId: string, messageId: string, userId: string): boolean {
  try {
    const rooms = getChatRooms()
    const roomIndex = rooms.findIndex((room) => room.sharedReservationId === sharedReservationId)

    if (roomIndex === -1) return false

    const messageIndex = rooms[roomIndex].messages.findIndex((msg) => msg.id === messageId)

    if (messageIndex === -1) return false

    if (!rooms[roomIndex].messages[messageIndex].readBy.includes(userId)) {
      rooms[roomIndex].messages[messageIndex].readBy.push(userId)
    }

    saveChatRooms(rooms)
    return true
  } catch (error) {
    console.error("Error marcando mensaje como leído:", error)
    return false
  }
}

// Marcar todos los mensajes como leídos
export function markAllMessagesAsRead(sharedReservationId: string, userId: string): boolean {
  try {
    const rooms = getChatRooms()
    const roomIndex = rooms.findIndex((room) => room.sharedReservationId === sharedReservationId)

    if (roomIndex === -1) return false

    rooms[roomIndex].messages.forEach((message) => {
      if (!message.readBy.includes(userId)) {
        message.readBy.push(userId)
      }
    })

    saveChatRooms(rooms)
    return true
  } catch (error) {
    console.error("Error marcando todos los mensajes como leídos:", error)
    return false
  }
}

// Añadir reacción a mensaje
export function addReactionToMessage(
  sharedReservationId: string,
  messageId: string,
  userId: string,
  emoji: string,
): boolean {
  try {
    const rooms = getChatRooms()
    const roomIndex = rooms.findIndex((room) => room.sharedReservationId === sharedReservationId)

    if (roomIndex === -1) return false

    const messageIndex = rooms[roomIndex].messages.findIndex((msg) => msg.id === messageId)

    if (messageIndex === -1) return false

    if (!rooms[roomIndex].messages[messageIndex].reactions) {
      rooms[roomIndex].messages[messageIndex].reactions = {}
    }

    const reactions = rooms[roomIndex].messages[messageIndex].reactions!

    if (!reactions[emoji]) {
      reactions[emoji] = []
    }

    if (!reactions[emoji].includes(userId)) {
      reactions[emoji].push(userId)
    } else {
      // Si ya reaccionó con ese emoji, quitarlo
      reactions[emoji] = reactions[emoji].filter((id) => id !== userId)
      if (reactions[emoji].length === 0) {
        delete reactions[emoji]
      }
    }

    saveChatRooms(rooms)
    return true
  } catch (error) {
    console.error("Error añadiendo reacción:", error)
    return false
  }
}

// Actualizar estado de escritura
export function updateTypingStatus(sharedReservationId: string, userId: string, isTyping: boolean): boolean {
  try {
    const rooms = getChatRooms()
    const roomIndex = rooms.findIndex((room) => room.sharedReservationId === sharedReservationId)

    if (roomIndex === -1) return false

    const participantIndex = rooms[roomIndex].participants.findIndex((p) => p.id === userId)

    if (participantIndex === -1) return false

    rooms[roomIndex].participants[participantIndex].isTyping = isTyping

    saveChatRooms(rooms)
    return true
  } catch (error) {
    console.error("Error actualizando estado de escritura:", error)
    return false
  }
}

// Votar en poll
export function voteInPoll(
  sharedReservationId: string,
  messageId: string,
  userId: string,
  optionIndex: string,
): boolean {
  try {
    const rooms = getChatRooms()
    const roomIndex = rooms.findIndex((room) => room.sharedReservationId === sharedReservationId)

    if (roomIndex === -1) return false

    const messageIndex = rooms[roomIndex].messages.findIndex((msg) => msg.id === messageId)

    if (messageIndex === -1 || rooms[roomIndex].messages[messageIndex].type !== "poll") return false

    if (!rooms[roomIndex].messages[messageIndex].metadata?.poll) return false

    rooms[roomIndex].messages[messageIndex].metadata!.poll!.votes[userId] = optionIndex

    saveChatRooms(rooms)
    return true
  } catch (error) {
    console.error("Error votando en poll:", error)
    return false
  }
}

// Obtener mensajes no leídos
export function getUnreadMessagesCount(sharedReservationId: string, userId: string): number {
  try {
    const room = getChatRoomByReservationId(sharedReservationId)
    if (!room) return 0

    return room.messages.filter((msg) => !msg.readBy.includes(userId) && msg.senderId !== userId).length
  } catch (error) {
    console.error("Error obteniendo mensajes no leídos:", error)
    return 0
  }
}

// Obtener participantes que están escribiendo
export function getTypingParticipants(sharedReservationId: string, excludeUserId: string): ChatParticipant[] {
  try {
    const room = getChatRoomByReservationId(sharedReservationId)
    if (!room) return []

    return room.participants.filter((p) => p.isTyping && p.id !== excludeUserId)
  } catch (error) {
    console.error("Error obteniendo participantes escribiendo:", error)
    return []
  }
}

// Crear mensaje de sugerencia de plato
export function createMenuItemMessage(
  sharedReservationId: string,
  senderId: string,
  senderName: string,
  menuItem: { id: number; name: string; price: number; image: string },
  message: string,
): ChatMessage | null {
  return sendMessage(sharedReservationId, senderId, senderName, "menu_item", message, {
    menuItem,
  })
}

// Crear mensaje de sugerencia de horario
export function createTimeSuggestionMessage(
  sharedReservationId: string,
  senderId: string,
  senderName: string,
  originalTime: string,
  suggestedTime: string,
  reason?: string,
): ChatMessage | null {
  return sendMessage(
    sharedReservationId,
    senderId,
    senderName,
    "time_suggestion",
    `${senderName} sugiere cambiar la hora de ${originalTime} a ${suggestedTime}${reason ? `: ${reason}` : ""}`,
    {
      timeSuggestion: {
        originalTime,
        suggestedTime,
        reason,
      },
    },
  )
}

// Crear poll
export function createPollMessage(
  sharedReservationId: string,
  senderId: string,
  senderName: string,
  question: string,
  options: string[],
): ChatMessage | null {
  return sendMessage(sharedReservationId, senderId, senderName, "poll", question, {
    poll: {
      question,
      options,
      votes: {},
    },
  })
}

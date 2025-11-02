"use client"

import { useState, useEffect, useCallback } from "react"
import {
  getChatRoomByReservationId,
  createChatRoom,
  addParticipantToChat,
  sendMessage,
  markAllMessagesAsRead,
  addReactionToMessage,
  updateTypingStatus,
  voteInPoll,
  getUnreadMessagesCount,
  getTypingParticipants,
  createMenuItemMessage,
  createTimeSuggestionMessage,
  createPollMessage,
  type ChatRoom,
  type ChatParticipant,
} from "@/lib/chat-service"

export function useChat(sharedReservationId: string, currentUserId: string, currentUserName: string) {
  const [chatRoom, setChatRoom] = useState<ChatRoom | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isTyping, setIsTyping] = useState(false)
  const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(null)

  // Cargar sala de chat
  const loadChatRoom = useCallback(() => {
    const room = getChatRoomByReservationId(sharedReservationId)
    setChatRoom(room)
    setIsLoading(false)

    // Marcar todos los mensajes como leídos al cargar
    if (room) {
      markAllMessagesAsRead(sharedReservationId, currentUserId)
    }
  }, [sharedReservationId, currentUserId])

  // Inicializar chat
  useEffect(() => {
    loadChatRoom()

    // Simular actualizaciones en tiempo real
    const interval = setInterval(() => {
      loadChatRoom()
    }, 2000)

    return () => clearInterval(interval)
  }, [loadChatRoom])

  // Crear sala de chat si no existe
  const initializeChat = useCallback(() => {
    if (!chatRoom) {
      const newRoom = createChatRoom(sharedReservationId, currentUserId, currentUserName)
      setChatRoom(newRoom)
      return newRoom
    }
    return chatRoom
  }, [chatRoom, sharedReservationId, currentUserId, currentUserName])

  // Añadir participante
  const addParticipant = useCallback(
    (participant: Omit<ChatParticipant, "isOnline" | "lastSeen" | "isTyping">) => {
      const success = addParticipantToChat(sharedReservationId, participant)
      if (success) {
        loadChatRoom()
      }
      return success
    },
    [sharedReservationId, loadChatRoom],
  )

  // Enviar mensaje de texto
  const sendTextMessage = useCallback(
    (content: string, replyTo?: string) => {
      const message = sendMessage(
        sharedReservationId,
        currentUserId,
        currentUserName,
        "text",
        content,
        undefined,
        replyTo,
      )
      if (message) {
        loadChatRoom()
      }
      return message
    },
    [sharedReservationId, currentUserId, currentUserName, loadChatRoom],
  )

  // Compartir plato del menú
  const shareMenuItem = useCallback(
    (menuItem: { id: number; name: string; price: number; image: string }, message: string) => {
      const chatMessage = createMenuItemMessage(sharedReservationId, currentUserId, currentUserName, menuItem, message)
      if (chatMessage) {
        loadChatRoom()
      }
      return chatMessage
    },
    [sharedReservationId, currentUserId, currentUserName, loadChatRoom],
  )

  // Sugerir cambio de horario
  const suggestTimeChange = useCallback(
    (originalTime: string, suggestedTime: string, reason?: string) => {
      const message = createTimeSuggestionMessage(
        sharedReservationId,
        currentUserId,
        currentUserName,
        originalTime,
        suggestedTime,
        reason,
      )
      if (message) {
        loadChatRoom()
      }
      return message
    },
    [sharedReservationId, currentUserId, currentUserName, loadChatRoom],
  )

  // Crear encuesta
  const createPoll = useCallback(
    (question: string, options: string[]) => {
      const message = createPollMessage(sharedReservationId, currentUserId, currentUserName, question, options)
      if (message) {
        loadChatRoom()
      }
      return message
    },
    [sharedReservationId, currentUserId, currentUserName, loadChatRoom],
  )

  // Añadir reacción
  const addReaction = useCallback(
    (messageId: string, emoji: string) => {
      const success = addReactionToMessage(sharedReservationId, messageId, currentUserId, emoji)
      if (success) {
        loadChatRoom()
      }
      return success
    },
    [sharedReservationId, currentUserId, loadChatRoom],
  )

  // Votar en encuesta
  const vote = useCallback(
    (messageId: string, optionIndex: string) => {
      const success = voteInPoll(sharedReservationId, messageId, currentUserId, optionIndex)
      if (success) {
        loadChatRoom()
      }
      return success
    },
    [sharedReservationId, currentUserId, loadChatRoom],
  )

  // Manejar estado de escritura
  const handleTyping = useCallback(() => {
    if (!isTyping) {
      setIsTyping(true)
      updateTypingStatus(sharedReservationId, currentUserId, true)
    }

    // Limpiar timeout anterior
    if (typingTimeout) {
      clearTimeout(typingTimeout)
    }

    // Establecer nuevo timeout
    const timeout = setTimeout(() => {
      setIsTyping(false)
      updateTypingStatus(sharedReservationId, currentUserId, false)
    }, 2000)

    setTypingTimeout(timeout)
  }, [isTyping, sharedReservationId, currentUserId, typingTimeout])

  // Obtener mensajes no leídos
  const unreadCount = chatRoom ? getUnreadMessagesCount(sharedReservationId, currentUserId) : 0

  // Obtener participantes escribiendo
  const typingParticipants = chatRoom ? getTypingParticipants(sharedReservationId, currentUserId) : []

  return {
    chatRoom,
    isLoading,
    unreadCount,
    typingParticipants,
    initializeChat,
    addParticipant,
    sendTextMessage,
    shareMenuItem,
    suggestTimeChange,
    createPoll,
    addReaction,
    vote,
    handleTyping,
    loadChatRoom,
  }
}

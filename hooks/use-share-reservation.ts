"use client"

import { useState, useEffect } from "react"
import {
  createSharedReservation,
  getSharedReservations,
  getSharedReservationById,
  updateGuestStatus,
  getContacts,
  getShareGroups,
  shareReservationNative,
  copyShareLink,
  sendEmailInvitation,
  sendWhatsAppInvitation,
  getShareStats,
  type SharedReservation,
  type SharedGuest,
  type Contact,
  type ShareGroup,
} from "@/lib/share-service"

export function useShareReservation() {
  const [sharedReservations, setSharedReservations] = useState<SharedReservation[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [shareGroups, setShareGroups] = useState<ShareGroup[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Cargar datos iniciales
  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    try {
      setSharedReservations(getSharedReservations())
      setContacts(getContacts())
      setShareGroups(getShareGroups())
    } catch (error) {
      console.error("Error cargando datos de compartir:", error)
    } finally {
      setIsLoading(false)
    }
  }

  // Crear nueva reserva compartida
  const shareReservation = (
    reservationId: string,
    hostName: string,
    hostEmail: string,
    selectedGuests: Omit<SharedGuest, "id" | "status" | "invitedAt">[],
    reservationDetails: SharedReservation["reservationDetails"],
  ): SharedReservation => {
    const sharedReservation = createSharedReservation(
      reservationId,
      hostName,
      hostEmail,
      selectedGuests,
      reservationDetails,
    )

    setSharedReservations((prev) => [...prev, sharedReservation])
    return sharedReservation
  }

  // Actualizar estado de invitado
  const updateGuestResponse = (
    sharedReservationId: string,
    guestId: string,
    status: "confirmed" | "declined",
    message?: string,
  ): boolean => {
    const success = updateGuestStatus(sharedReservationId, guestId, status, message)
    if (success) {
      loadData() // Recargar datos
    }
    return success
  }

  // Compartir usando API nativa
  const shareNative = async (sharedReservationId: string): Promise<boolean> => {
    const sharedReservation = getSharedReservationById(sharedReservationId)
    if (!sharedReservation) return false

    return await shareReservationNative(sharedReservation)
  }

  // Copiar enlace
  const copyLink = async (sharedReservationId: string): Promise<boolean> => {
    const sharedReservation = getSharedReservationById(sharedReservationId)
    if (!sharedReservation) return false

    return await copyShareLink(sharedReservation.shareLink)
  }

  // Enviar invitaciones
  const sendInvitations = async (
    sharedReservationId: string,
    method: "email" | "whatsapp" | "both",
  ): Promise<boolean> => {
    const sharedReservation = getSharedReservationById(sharedReservationId)
    if (!sharedReservation) return false

    try {
      for (const guest of sharedReservation.guests) {
        if (guest.status === "pending") {
          if (method === "email" || method === "both") {
            if (guest.email) {
              await sendEmailInvitation(guest, sharedReservation)
            }
          }
          if (method === "whatsapp" || method === "both") {
            if (guest.phone) {
              sendWhatsAppInvitation(guest, sharedReservation)
            }
          }
        }
      }
      return true
    } catch (error) {
      console.error("Error enviando invitaciones:", error)
      return false
    }
  }

  // Obtener estadísticas
  const getStats = (sharedReservationId: string) => {
    return getShareStats(sharedReservationId)
  }

  // Obtener reservas compartidas del usuario
  const getUserSharedReservations = () => {
    return sharedReservations.filter((sr) => sr.isActive)
  }

  // Obtener invitaciones recibidas (simulado)
  const getReceivedInvitations = () => {
    // En una implementación real, esto vendría del servidor
    return sharedReservations.filter((sr) =>
      sr.guests.some((guest) => guest.email === "usuario@email.com" || guest.phone === "+51 987 654 325"),
    )
  }

  return {
    sharedReservations,
    contacts,
    shareGroups,
    isLoading,
    shareReservation,
    updateGuestResponse,
    shareNative,
    copyLink,
    sendInvitations,
    getStats,
    getUserSharedReservations,
    getReceivedInvitations,
    loadData,
  }
}

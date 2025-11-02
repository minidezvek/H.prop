"use client"

// Tipos para el sistema de compartir
export interface SharedReservation {
  id: string
  reservationId: string
  hostId: string
  hostName: string
  hostEmail: string
  guests: SharedGuest[]
  shareLink: string
  createdAt: string
  expiresAt: string
  isActive: boolean
  reservationDetails: {
    date: string
    time: string
    guests: number
    table: string
    restaurantName: string
    restaurantAddress: string
  }
}

export interface SharedGuest {
  id: string
  name: string
  email?: string
  phone?: string
  status: "pending" | "confirmed" | "declined"
  invitedAt: string
  respondedAt?: string
  message?: string
}

export interface Contact {
  id: string
  name: string
  email?: string
  phone?: string
  avatar?: string
  isFavorite: boolean
  lastSharedAt?: string
}

export interface ShareGroup {
  id: string
  name: string
  description?: string
  members: Contact[]
  createdAt: string
  isDefault: boolean
}

// Generar enlace único para compartir reserva
export function generateShareLink(reservationId: string): string {
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://kraken-app.com"
  const shareToken = btoa(`${reservationId}_${Date.now()}_${Math.random()}`).replace(/[+/=]/g, "")
  return `${baseUrl}/reserva-compartida/${shareToken}`
}

// Crear reserva compartida
export function createSharedReservation(
  reservationId: string,
  hostName: string,
  hostEmail: string,
  guests: Omit<SharedGuest, "id" | "status" | "invitedAt">[],
  reservationDetails: SharedReservation["reservationDetails"],
): SharedReservation {
  const sharedReservation: SharedReservation = {
    id: `shared_${Date.now()}`,
    reservationId,
    hostId: `user_${Date.now()}`,
    hostName,
    hostEmail,
    guests: guests.map((guest) => ({
      ...guest,
      id: `guest_${Date.now()}_${Math.random()}`,
      status: "pending" as const,
      invitedAt: new Date().toISOString(),
    })),
    shareLink: generateShareLink(reservationId),
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 días
    isActive: true,
    reservationDetails,
  }

  // Guardar en localStorage (en una app real iría al servidor)
  const sharedReservations = getSharedReservations()
  sharedReservations.push(sharedReservation)
  localStorage.setItem("shared-reservations", JSON.stringify(sharedReservations))

  return sharedReservation
}

// Obtener reservas compartidas
export function getSharedReservations(): SharedReservation[] {
  try {
    const stored = localStorage.getItem("shared-reservations")
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error("Error obteniendo reservas compartidas:", error)
    return []
  }
}

// Obtener reserva compartida por ID
export function getSharedReservationById(id: string): SharedReservation | null {
  const sharedReservations = getSharedReservations()
  return sharedReservations.find((sr) => sr.id === id) || null
}

// Actualizar estado de invitado
export function updateGuestStatus(
  sharedReservationId: string,
  guestId: string,
  status: "confirmed" | "declined",
  message?: string,
): boolean {
  try {
    const sharedReservations = getSharedReservations()
    const reservationIndex = sharedReservations.findIndex((sr) => sr.id === sharedReservationId)

    if (reservationIndex === -1) return false

    const guestIndex = sharedReservations[reservationIndex].guests.findIndex((g) => g.id === guestId)

    if (guestIndex === -1) return false

    sharedReservations[reservationIndex].guests[guestIndex] = {
      ...sharedReservations[reservationIndex].guests[guestIndex],
      status,
      respondedAt: new Date().toISOString(),
      message,
    }

    localStorage.setItem("shared-reservations", JSON.stringify(sharedReservations))
    return true
  } catch (error) {
    console.error("Error actualizando estado de invitado:", error)
    return false
  }
}

// Obtener contactos
export function getContacts(): Contact[] {
  try {
    const stored = localStorage.getItem("user-contacts")
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error("Error obteniendo contactos:", error)
  }

  // Contactos de ejemplo
  const defaultContacts: Contact[] = [
    {
      id: "contact_1",
      name: "María González",
      email: "maria.gonzalez@email.com",
      phone: "+51 987 654 321",
      isFavorite: true,
    },
    {
      id: "contact_2",
      name: "Carlos Mendoza",
      email: "carlos.mendoza@email.com",
      phone: "+51 987 654 322",
      isFavorite: true,
    },
    {
      id: "contact_3",
      name: "Ana Rodríguez",
      email: "ana.rodriguez@email.com",
      phone: "+51 987 654 323",
      isFavorite: false,
    },
    {
      id: "contact_4",
      name: "Luis Fernández",
      email: "luis.fernandez@email.com",
      phone: "+51 987 654 324",
      isFavorite: false,
    },
  ]

  localStorage.setItem("user-contacts", JSON.stringify(defaultContacts))
  return defaultContacts
}

// Guardar contactos
export function saveContacts(contacts: Contact[]): void {
  try {
    localStorage.setItem("user-contacts", JSON.stringify(contacts))
  } catch (error) {
    console.error("Error guardando contactos:", error)
  }
}

// Añadir contacto
export function addContact(contact: Omit<Contact, "id">): Contact {
  const newContact: Contact = {
    ...contact,
    id: `contact_${Date.now()}`,
  }

  const contacts = getContacts()
  contacts.push(newContact)
  saveContacts(contacts)

  return newContact
}

// Obtener grupos de contactos
export function getShareGroups(): ShareGroup[] {
  try {
    const stored = localStorage.getItem("share-groups")
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error("Error obteniendo grupos:", error)
  }

  // Grupos de ejemplo
  const defaultGroups: ShareGroup[] = [
    {
      id: "group_family",
      name: "Familia",
      description: "Miembros de la familia",
      members: getContacts().slice(0, 2),
      createdAt: new Date().toISOString(),
      isDefault: true,
    },
    {
      id: "group_friends",
      name: "Amigos",
      description: "Grupo de amigos cercanos",
      members: getContacts().slice(2),
      createdAt: new Date().toISOString(),
      isDefault: false,
    },
  ]

  localStorage.setItem("share-groups", JSON.stringify(defaultGroups))
  return defaultGroups
}

// Guardar grupos
export function saveShareGroups(groups: ShareGroup[]): void {
  try {
    localStorage.setItem("share-groups", JSON.stringify(groups))
  } catch (error) {
    console.error("Error guardando grupos:", error)
  }
}

// Compartir usando Web Share API
export async function shareReservationNative(sharedReservation: SharedReservation): Promise<boolean> {
  if (!navigator.share) {
    return false
  }

  try {
    const { reservationDetails } = sharedReservation
    await navigator.share({
      title: `Invitación a ${reservationDetails.restaurantName}`,
      text: `¡Te invito a cenar en ${reservationDetails.restaurantName}! ${reservationDetails.date} a las ${reservationDetails.time}`,
      url: sharedReservation.shareLink,
    })
    return true
  } catch (error) {
    console.error("Error compartiendo:", error)
    return false
  }
}

// Copiar enlace al portapapeles
export async function copyShareLink(shareLink: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(shareLink)
    return true
  } catch (error) {
    console.error("Error copiando enlace:", error)
    return false
  }
}

// Enviar invitación por email (simulado)
export async function sendEmailInvitation(guest: SharedGuest, sharedReservation: SharedReservation): Promise<boolean> {
  // En una implementación real, esto enviaría un email
  console.log("Enviando invitación por email a:", guest.email)
  console.log("Enlace:", sharedReservation.shareLink)

  // Simular envío
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, 1000)
  })
}

// Enviar invitación por WhatsApp
export function sendWhatsAppInvitation(guest: SharedGuest, sharedReservation: SharedReservation): void {
  const { reservationDetails } = sharedReservation
  const message = `¡Hola ${guest.name}! Te invito a cenar en ${reservationDetails.restaurantName} el ${reservationDetails.date} a las ${reservationDetails.time}. ¡Confirma tu asistencia aquí: ${sharedReservation.shareLink}`

  const whatsappUrl = `https://wa.me/${guest.phone?.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`
  window.open(whatsappUrl, "_blank")
}

// Obtener estadísticas de reserva compartida
export function getShareStats(sharedReservationId: string): {
  total: number
  confirmed: number
  pending: number
  declined: number
} {
  const sharedReservation = getSharedReservationById(sharedReservationId)
  if (!sharedReservation) {
    return { total: 0, confirmed: 0, pending: 0, declined: 0 }
  }

  const stats = sharedReservation.guests.reduce(
    (acc, guest) => {
      acc.total++
      acc[guest.status]++
      return acc
    },
    { total: 0, confirmed: 0, pending: 0, declined: 0 },
  )

  return stats
}

"use client"

// Configuración de Google Calendar API - DEMO MODE
const GOOGLE_CALENDAR_ENABLED = false // Set to true only with real credentials
const GOOGLE_CLIENT_ID = "your-google-client-id.apps.googleusercontent.com"
const GOOGLE_API_KEY = "your-google-api-key"
const DISCOVERY_DOC = "https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest"
const SCOPES = "https://www.googleapis.com/auth/calendar.events"

// Tipos para eventos de calendario
export interface CalendarEvent {
  id?: string
  summary: string
  description: string
  start: {
    dateTime: string
    timeZone: string
  }
  end: {
    dateTime: string
    timeZone: string
  }
  location?: string
  reminders: {
    useDefault: boolean
    overrides?: Array<{
      method: string
      minutes: number
    }>
  }
  extendedProperties?: {
    private: {
      krakenReservationId: string
      krakenRestaurant: string
    }
  }
}

export interface ReservationData {
  id: string
  date: string
  time: string
  guests: number
  table: string
  customerName: string
  customerEmail?: string
  customerPhone?: string
}

// Estado de la API de Google
let gapi: any = null
let isInitialized = false

// Inicializar Google API
export async function initializeGoogleAPI(): Promise<boolean> {
  // Return false immediately if Google Calendar is disabled
  if (!GOOGLE_CALENDAR_ENABLED) {
    console.log("Google Calendar integration is disabled (demo mode)")
    return false
  }

  try {
    // Cargar la biblioteca de Google API si no está cargada
    if (!window.gapi) {
      await loadGoogleAPIScript()
    }

    gapi = window.gapi

    // Inicializar la API
    await new Promise<void>((resolve, reject) => {
      gapi.load("client:auth2", {
        callback: resolve,
        onerror: reject,
      })
    })

    // Inicializar el cliente
    await gapi.client.init({
      apiKey: GOOGLE_API_KEY,
      clientId: GOOGLE_CLIENT_ID,
      discoveryDocs: [DISCOVERY_DOC],
      scope: SCOPES,
    })

    isInitialized = true
    return true
  } catch (error) {
    console.error("Error inicializando Google API:", error)
    return false
  }
}

// Cargar el script de Google API
function loadGoogleAPIScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector('script[src="https://apis.google.com/js/api.js"]')) {
      resolve()
      return
    }

    const script = document.createElement("script")
    script.src = "https://apis.google.com/js/api.js"
    script.onload = () => resolve()
    script.onerror = () => reject(new Error("Failed to load Google API script"))
    document.head.appendChild(script)
  })
}

// Verificar si el usuario está autenticado
export function isSignedIn(): boolean {
  if (!GOOGLE_CALENDAR_ENABLED || !isInitialized || !gapi) return false
  return gapi.auth2.getAuthInstance().isSignedIn.get()
}

// Obtener información del usuario autenticado
export function getCurrentUser(): any {
  if (!isSignedIn()) return null
  return gapi.auth2.getAuthInstance().currentUser.get()
}

// Iniciar sesión con Google
export async function signInToGoogle(): Promise<boolean> {
  if (!GOOGLE_CALENDAR_ENABLED) {
    console.log("Google Calendar is disabled - showing demo message")
    return false
  }
  try {
    if (!isInitialized) {
      const initialized = await initializeGoogleAPI()
      if (!initialized) return false
    }

    const authInstance = gapi.auth2.getAuthInstance()
    await authInstance.signIn()
    return true
  } catch (error) {
    console.error("Error al iniciar sesión con Google:", error)
    return false
  }
}

// Cerrar sesión de Google
export async function signOutFromGoogle(): Promise<boolean> {
  try {
    if (!isInitialized || !gapi) return false

    const authInstance = gapi.auth2.getAuthInstance()
    await authInstance.signOut()
    return true
  } catch (error) {
    console.error("Error al cerrar sesión de Google:", error)
    return false
  }
}

// Crear evento en Google Calendar
export async function createCalendarEvent(reservation: ReservationData): Promise<string | null> {
  try {
    if (!isSignedIn()) {
      throw new Error("Usuario no autenticado")
    }

    const event = createEventFromReservation(reservation)

    const response = await gapi.client.calendar.events.insert({
      calendarId: "primary",
      resource: event,
    })

    console.log("Evento creado en Google Calendar:", response.result.id)
    return response.result.id
  } catch (error) {
    console.error("Error creando evento en Google Calendar:", error)
    return null
  }
}

// Actualizar evento en Google Calendar
export async function updateCalendarEvent(eventId: string, reservation: ReservationData): Promise<boolean> {
  try {
    if (!isSignedIn()) {
      throw new Error("Usuario no autenticado")
    }

    const event = createEventFromReservation(reservation)

    await gapi.client.calendar.events.update({
      calendarId: "primary",
      eventId: eventId,
      resource: event,
    })

    console.log("Evento actualizado en Google Calendar:", eventId)
    return true
  } catch (error) {
    console.error("Error actualizando evento en Google Calendar:", error)
    return false
  }
}

// Eliminar evento de Google Calendar
export async function deleteCalendarEvent(eventId: string): Promise<boolean> {
  try {
    if (!isSignedIn()) {
      throw new Error("Usuario no autenticado")
    }

    await gapi.client.calendar.events.delete({
      calendarId: "primary",
      eventId: eventId,
    })

    console.log("Evento eliminado de Google Calendar:", eventId)
    return true
  } catch (error) {
    console.error("Error eliminando evento de Google Calendar:", error)
    return false
  }
}

// Buscar eventos de Kraken en Google Calendar
export async function findKrakenEvents(): Promise<CalendarEvent[]> {
  try {
    if (!isSignedIn()) {
      throw new Error("Usuario no autenticado")
    }

    const response = await gapi.client.calendar.events.list({
      calendarId: "primary",
      q: "Kraken Restaurant",
      timeMin: new Date().toISOString(),
      maxResults: 50,
      singleEvents: true,
      orderBy: "startTime",
    })

    return response.result.items || []
  } catch (error) {
    console.error("Error buscando eventos de Kraken:", error)
    return []
  }
}

// Crear objeto de evento a partir de datos de reserva
function createEventFromReservation(reservation: ReservationData): CalendarEvent {
  const startDateTime = new Date(`${reservation.date}T${reservation.time}:00`)
  const endDateTime = new Date(startDateTime.getTime() + 2 * 60 * 60 * 1000) // 2 horas después

  return {
    summary: `Reserva en Kraken Restaurant`,
    description: `Reserva para ${reservation.guests} persona${reservation.guests > 1 ? "s" : ""} en ${reservation.table}.\n\nRestaurante: Kraken\nUbicación: Ica, Perú\nTeléfono: +51 956 123 456\n\n¡Esperamos verte pronto!`,
    start: {
      dateTime: startDateTime.toISOString(),
      timeZone: "America/Lima",
    },
    end: {
      dateTime: endDateTime.toISOString(),
      timeZone: "America/Lima",
    },
    location: "Kraken Restaurant, Ica, Perú",
    reminders: {
      useDefault: false,
      overrides: [
        { method: "popup", minutes: 1440 }, // 24 horas antes
        { method: "popup", minutes: 60 }, // 1 hora antes
      ],
    },
    extendedProperties: {
      private: {
        krakenReservationId: reservation.id,
        krakenRestaurant: "kraken-ica",
      },
    },
  }
}

// Obtener configuración de sincronización
export function getSyncSettings(): {
  enabled: boolean
  autoSync: boolean
  reminderMinutes: number[]
} {
  try {
    const settings = localStorage.getItem("google-calendar-sync-settings")
    if (settings) {
      return JSON.parse(settings)
    }
  } catch (error) {
    console.error("Error obteniendo configuración de sincronización:", error)
  }

  // Configuración por defecto
  return {
    enabled: false,
    autoSync: true,
    reminderMinutes: [1440, 60], // 24 horas y 1 hora antes
  }
}

// Guardar configuración de sincronización
export function saveSyncSettings(settings: {
  enabled: boolean
  autoSync: boolean
  reminderMinutes: number[]
}): void {
  try {
    localStorage.setItem("google-calendar-sync-settings", JSON.stringify(settings))
  } catch (error) {
    console.error("Error guardando configuración de sincronización:", error)
  }
}

// Obtener mapeo de reservas a eventos de calendario
export function getReservationEventMapping(): Record<string, string> {
  try {
    const mapping = localStorage.getItem("reservation-calendar-mapping")
    return mapping ? JSON.parse(mapping) : {}
  } catch (error) {
    console.error("Error obteniendo mapeo de reservas:", error)
    return {}
  }
}

// Guardar mapeo de reservas a eventos de calendario
export function saveReservationEventMapping(mapping: Record<string, string>): void {
  try {
    localStorage.setItem("reservation-calendar-mapping", JSON.stringify(mapping))
  } catch (error) {
    console.error("Error guardando mapeo de reservas:", error)
  }
}

// Añadir mapeo de reserva a evento
export function addReservationEventMapping(reservationId: string, eventId: string): void {
  const mapping = getReservationEventMapping()
  mapping[reservationId] = eventId
  saveReservationEventMapping(mapping)
}

// Eliminar mapeo de reserva a evento
export function removeReservationEventMapping(reservationId: string): void {
  const mapping = getReservationEventMapping()
  delete mapping[reservationId]
  saveReservationEventMapping(mapping)
}

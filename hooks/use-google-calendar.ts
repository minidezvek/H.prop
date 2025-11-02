"use client"

import { useState, useEffect } from "react"
import {
  initializeGoogleAPI,
  isSignedIn,
  getCurrentUser,
  signInToGoogle,
  signOutFromGoogle,
  createCalendarEvent,
  updateCalendarEvent,
  deleteCalendarEvent,
  findKrakenEvents,
  getSyncSettings,
  saveSyncSettings,
  getReservationEventMapping,
  addReservationEventMapping,
  removeReservationEventMapping,
  type ReservationData,
} from "@/lib/google-calendar-service"

export function useGoogleCalendar() {
  const [isInitialized, setIsInitialized] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [syncSettings, setSyncSettings] = useState(getSyncSettings())

  // Inicializar Google API al montar el componente
  useEffect(() => {
    async function initialize() {
      try {
        const initialized = await initializeGoogleAPI()
        setIsInitialized(initialized)

        if (initialized) {
          const signedIn = isSignedIn()
          setIsAuthenticated(signedIn)

          if (signedIn) {
            const user = getCurrentUser()
            setCurrentUser(user)
          }
        } else {
          // Google Calendar is disabled - this is normal in demo mode
          console.log("Google Calendar integration not available")
        }
      } catch (error) {
        console.error("Error inicializando Google Calendar:", error)
      } finally {
        setIsLoading(false)
      }
    }

    initialize()
  }, [])

  // Iniciar sesión
  const signIn = async (): Promise<boolean> => {
    setIsLoading(true)
    try {
      const success = await signInToGoogle()
      if (success) {
        setIsAuthenticated(true)
        const user = getCurrentUser()
        setCurrentUser(user)
      }
      return success
    } catch (error) {
      console.error("Error al iniciar sesión:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  // Cerrar sesión
  const signOut = async (): Promise<boolean> => {
    setIsLoading(true)
    try {
      const success = await signOutFromGoogle()
      if (success) {
        setIsAuthenticated(false)
        setCurrentUser(null)
        // Deshabilitar sincronización al cerrar sesión
        const newSettings = { ...syncSettings, enabled: false }
        setSyncSettings(newSettings)
        saveSyncSettings(newSettings)
      }
      return success
    } catch (error) {
      console.error("Error al cerrar sesión:", error)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  // Sincronizar reserva con Google Calendar
  const syncReservation = async (reservation: ReservationData): Promise<boolean> => {
    if (!isAuthenticated || !syncSettings.enabled) {
      console.log("Google Calendar sync not available or disabled")
      return false
    }

    try {
      const eventId = await createCalendarEvent(reservation)
      if (eventId) {
        addReservationEventMapping(reservation.id, eventId)
        return true
      }
      return false
    } catch (error) {
      console.error("Error sincronizando reserva:", error)
      return false
    }
  }

  // Actualizar reserva en Google Calendar
  const updateReservationInCalendar = async (reservation: ReservationData): Promise<boolean> => {
    if (!isAuthenticated || !syncSettings.enabled) {
      return false
    }

    try {
      const mapping = getReservationEventMapping()
      const eventId = mapping[reservation.id]

      if (eventId) {
        return await updateCalendarEvent(eventId, reservation)
      } else {
        // Si no existe el evento, crearlo
        return await syncReservation(reservation)
      }
    } catch (error) {
      console.error("Error actualizando reserva en calendario:", error)
      return false
    }
  }

  // Eliminar reserva de Google Calendar
  const removeReservationFromCalendar = async (reservationId: string): Promise<boolean> => {
    if (!isAuthenticated) {
      return false
    }

    try {
      const mapping = getReservationEventMapping()
      const eventId = mapping[reservationId]

      if (eventId) {
        const success = await deleteCalendarEvent(eventId)
        if (success) {
          removeReservationEventMapping(reservationId)
        }
        return success
      }
      return true // Si no existe el evento, consideramos que fue exitoso
    } catch (error) {
      console.error("Error eliminando reserva del calendario:", error)
      return false
    }
  }

  // Obtener eventos de Kraken del calendario
  const getKrakenEvents = async () => {
    if (!isAuthenticated) {
      return []
    }

    try {
      return await findKrakenEvents()
    } catch (error) {
      console.error("Error obteniendo eventos de Kraken:", error)
      return []
    }
  }

  // Actualizar configuración de sincronización
  const updateSyncSettings = (newSettings: Partial<typeof syncSettings>) => {
    const updatedSettings = { ...syncSettings, ...newSettings }
    setSyncSettings(updatedSettings)
    saveSyncSettings(updatedSettings)
  }

  // Habilitar/deshabilitar sincronización
  const toggleSync = async (enabled: boolean): Promise<boolean> => {
    if (enabled && !isAuthenticated) {
      // Si se quiere habilitar pero no está autenticado, iniciar sesión
      const signInSuccess = await signIn()
      if (!signInSuccess) {
        return false
      }
    }

    updateSyncSettings({ enabled })
    return true
  }

  return {
    isInitialized,
    isAuthenticated,
    currentUser,
    isLoading,
    syncSettings,
    signIn,
    signOut,
    syncReservation,
    updateReservationInCalendar,
    removeReservationFromCalendar,
    getKrakenEvents,
    updateSyncSettings,
    toggleSync,
  }
}

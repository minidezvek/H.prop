"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertCircle, Clock } from "lucide-react"
import { useGoogleCalendar } from "@/hooks/use-google-calendar"
import { getReservationEventMapping } from "@/lib/google-calendar-service"

interface SyncStatusBadgeProps {
  reservationId: string
  size?: "sm" | "md" | "lg"
}

export default function SyncStatusBadge({ reservationId, size = "sm" }: SyncStatusBadgeProps) {
  const { isAuthenticated, syncSettings } = useGoogleCalendar()
  const [syncStatus, setSyncStatus] = useState<"synced" | "pending" | "not-synced" | "disabled">("disabled")

  useEffect(() => {
    if (!isAuthenticated || !syncSettings.enabled) {
      setSyncStatus("disabled")
      return
    }

    // Verificar si la reserva está sincronizada
    const mapping = getReservationEventMapping()
    if (mapping[reservationId]) {
      setSyncStatus("synced")
    } else {
      setSyncStatus("not-synced")
    }
  }, [reservationId, isAuthenticated, syncSettings.enabled])

  if (syncStatus === "disabled") {
    return null
  }

  const getStatusConfig = () => {
    switch (syncStatus) {
      case "synced":
        return {
          icon: <CheckCircle className="h-3 w-3" />,
          text: "Sincronizado",
          variant: "secondary" as const,
          className: "bg-green-100 text-green-800 border-green-200",
        }
      case "pending":
        return {
          icon: <Clock className="h-3 w-3" />,
          text: "Sincronizando...",
          variant: "secondary" as const,
          className: "bg-yellow-100 text-yellow-800 border-yellow-200",
        }
      case "not-synced":
        return {
          icon: <AlertCircle className="h-3 w-3" />,
          text: "No sincronizado",
          variant: "secondary" as const,
          className: "bg-red-100 text-red-800 border-red-200",
        }
      default:
        return null
    }
  }

  const config = getStatusConfig()
  if (!config) return null

  return (
    <Badge variant={config.variant} className={`${config.className} flex items-center gap-1`}>
      {config.icon}
      <span className="text-xs">{config.text}</span>
    </Badge>
  )
}

"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  Clock,
  Users,
  Share2,
  CheckCircle,
  XCircle,
  ClockIcon,
  Copy,
  MessageCircle,
  MoreHorizontal,
} from "lucide-react"
import { useShareReservation } from "@/hooks/use-share-reservation"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import ChatPreview from "@/components/chat-preview"

export default function SharedReservationsList() {
  const { getUserSharedReservations, getReceivedInvitations, getStats, copyLink, updateGuestResponse } =
    useShareReservation()

  const [sharedReservations, setSharedReservations] = useState<any[]>([])
  const [receivedInvitations, setReceivedInvitations] = useState<any[]>([])

  useEffect(() => {
    setSharedReservations(getUserSharedReservations())
    setReceivedInvitations(getReceivedInvitations())
  }, [])

  const handleCopyLink = async (sharedReservationId: string) => {
    const success = await copyLink(sharedReservationId)
    if (success) {
      // Mostrar notificación de éxito
      console.log("Enlace copiado")
    }
  }

  const handleGuestResponse = (sharedReservationId: string, guestId: string, status: "confirmed" | "declined") => {
    const success = updateGuestResponse(sharedReservationId, guestId, status)
    if (success) {
      // Actualizar la lista
      setReceivedInvitations(getReceivedInvitations())
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "declined":
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <ClockIcon className="h-4 w-4 text-yellow-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "declined":
        return "bg-red-100 text-red-800"
      default:
        return "bg-yellow-100 text-yellow-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Share2 className="mr-2 h-5 w-5 text-blue-600" />
          Reservas Compartidas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="sent" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="sent">Enviadas</TabsTrigger>
            <TabsTrigger value="received">Recibidas</TabsTrigger>
          </TabsList>

          <TabsContent value="sent" className="space-y-4">
            {sharedReservations.length === 0 ? (
              <div className="text-center py-8">
                <Share2 className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                <p className="text-gray-500">No has compartido ninguna reserva</p>
              </div>
            ) : (
              sharedReservations.map((sharedReservation) => {
                const stats = getStats(sharedReservation.id)
                return (
                  <Card key={sharedReservation.id} className="border-l-4 border-l-blue-500">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <Calendar className="h-4 w-4 text-blue-600 mr-2" />
                            <span className="font-medium">{formatDate(sharedReservation.reservationDetails.date)}</span>
                          </div>

                          <div className="space-y-1 text-sm text-gray-600 mb-3">
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-2" />
                              <span>{sharedReservation.reservationDetails.time}</span>
                            </div>
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-2" />
                              <span>
                                {sharedReservation.reservationDetails.guests} personas -{" "}
                                {sharedReservation.reservationDetails.table}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 mb-3">
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              {stats.confirmed} confirmados
                            </Badge>
                            <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                              {stats.pending} pendientes
                            </Badge>
                            {stats.declined > 0 && (
                              <Badge variant="secondary" className="bg-red-100 text-red-800">
                                {stats.declined} declinaron
                              </Badge>
                            )}
                          </div>

                          <div className="space-y-1">
                            {sharedReservation.guests.slice(0, 3).map((guest: any) => (
                              <div key={guest.id} className="flex items-center justify-between text-sm">
                                <span>{guest.name}</span>
                                <div className="flex items-center space-x-1">
                                  {getStatusIcon(guest.status)}
                                  <Badge variant="secondary" className={getStatusColor(guest.status)}>
                                    {guest.status === "confirmed"
                                      ? "Confirmado"
                                      : guest.status === "declined"
                                        ? "Declinó"
                                        : "Pendiente"}
                                  </Badge>
                                </div>
                              </div>
                            ))}
                            {sharedReservation.guests.length > 3 && (
                              <p className="text-xs text-gray-500">
                                Y {sharedReservation.guests.length - 3} invitado
                                {sharedReservation.guests.length - 3 > 1 ? "s" : ""} más...
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col space-y-2">
                          <ChatPreview
                            sharedReservationId={sharedReservation.id}
                            currentUserId="user_current"
                            currentUserName="Usuario Actual"
                            reservationDetails={sharedReservation.reservationDetails}
                          />

                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleCopyLink(sharedReservation.id)}>
                                <Copy className="h-4 w-4 mr-2" />
                                Copiar enlace
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <MessageCircle className="h-4 w-4 mr-2" />
                                Enviar recordatorio
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            )}
          </TabsContent>

          <TabsContent value="received" className="space-y-4">
            {receivedInvitations.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                <p className="text-gray-500">No tienes invitaciones pendientes</p>
              </div>
            ) : (
              receivedInvitations.map((invitation) => {
                const userGuest = invitation.guests.find(
                  (g: any) => g.email === "usuario@email.com" || g.phone === "+51 987 654 325",
                )
                return (
                  <Card key={invitation.id} className="border-l-4 border-l-green-500">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <span className="font-medium">Invitación de {invitation.hostName}</span>
                            {userGuest && (
                              <Badge variant="secondary" className={`ml-2 ${getStatusColor(userGuest.status)}`}>
                                {userGuest.status === "confirmed"
                                  ? "Confirmado"
                                  : userGuest.status === "declined"
                                    ? "Declinado"
                                    : "Pendiente"}
                              </Badge>
                            )}
                          </div>

                          <div className="space-y-1 text-sm text-gray-600 mb-3">
                            <div className="flex items-center">
                              <Calendar className="h-4 w-4 mr-2" />
                              <span>{formatDate(invitation.reservationDetails.date)}</span>
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-2" />
                              <span>{invitation.reservationDetails.time}</span>
                            </div>
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-2" />
                              <span>
                                {invitation.reservationDetails.guests} personas - {invitation.reservationDetails.table}
                              </span>
                            </div>
                          </div>

                          {userGuest?.message && (
                            <div className="bg-blue-50 p-2 rounded text-sm text-blue-800 mb-3">
                              <MessageCircle className="h-4 w-4 inline mr-1" />
                              {userGuest.message}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col space-y-2">
                          <ChatPreview
                            sharedReservationId={invitation.id}
                            currentUserId="user_current"
                            currentUserName="Usuario Actual"
                            reservationDetails={invitation.reservationDetails}
                          />

                          {userGuest?.status === "pending" && (
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                onClick={() => handleGuestResponse(invitation.id, userGuest.id, "confirmed")}
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Confirmar
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleGuestResponse(invitation.id, userGuest.id, "declined")}
                              >
                                <XCircle className="h-4 w-4 mr-1" />
                                Declinar
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

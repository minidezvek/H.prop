"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Users, Mail, Phone, Share2, Copy, UserPlus, Send, CheckCircle, Clock, X, MessageCircle } from "lucide-react"
import { useShareReservation } from "@/hooks/use-share-reservation"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { createChatRoom, addParticipantToChat } from "@/lib/chat-service"

interface ShareReservationModalProps {
  isOpen: boolean
  onClose: () => void
  reservation: {
    id: string
    date: string
    time: string
    guests: number
    table: string
  }
}

export default function ShareReservationModal({ isOpen, onClose, reservation }: ShareReservationModalProps) {
  const { contacts, shareGroups, shareReservation, shareNative, copyLink, sendInvitations } = useShareReservation()

  const [selectedContacts, setSelectedContacts] = useState<string[]>([])
  const [customGuests, setCustomGuests] = useState<{ name: string; email: string; phone: string }[]>([])
  const [newGuest, setNewGuest] = useState({ name: "", email: "", phone: "" })
  const [personalMessage, setPersonalMessage] = useState("")
  const [isSharing, setIsSharing] = useState(false)
  const [shareResult, setShareResult] = useState<{ success: boolean; message: string } | null>(null)
  const [sharedReservationId, setSharedReservationId] = useState<string | null>(null)
  const [createChat, setCreateChat] = useState(true)

  const handleContactToggle = (contactId: string) => {
    setSelectedContacts((prev) =>
      prev.includes(contactId) ? prev.filter((id) => id !== contactId) : [...prev, contactId],
    )
  }

  const handleGroupSelect = (groupId: string) => {
    const group = shareGroups.find((g) => g.id === groupId)
    if (group) {
      const groupContactIds = group.members.map((m) => m.id)
      setSelectedContacts((prev) => {
        const newSelection = [...prev]
        groupContactIds.forEach((id) => {
          if (!newSelection.includes(id)) {
            newSelection.push(id)
          }
        })
        return newSelection
      })
    }
  }

  const addCustomGuest = () => {
    if (newGuest.name.trim()) {
      setCustomGuests((prev) => [...prev, { ...newGuest }])
      setNewGuest({ name: "", email: "", phone: "" })
    }
  }

  const removeCustomGuest = (index: number) => {
    setCustomGuests((prev) => prev.filter((_, i) => i !== index))
  }

  const handleShare = async () => {
    setIsSharing(true)
    setShareResult(null)

    try {
      // Preparar lista de invitados
      const selectedContactsData = contacts.filter((c) => selectedContacts.includes(c.id))
      const allGuests = [
        ...selectedContactsData.map((contact) => ({
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
          message: personalMessage,
        })),
        ...customGuests.map((guest) => ({
          name: guest.name,
          email: guest.email || undefined,
          phone: guest.phone || undefined,
          message: personalMessage,
        })),
      ]

      if (allGuests.length === 0) {
        setShareResult({ success: false, message: "Selecciona al menos un invitado" })
        return
      }

      // Crear reserva compartida
      const sharedReservation = shareReservation(
        reservation.id,
        "Usuario Actual", // En una app real vendría del contexto de usuario
        "usuario@email.com",
        allGuests,
        {
          date: reservation.date,
          time: reservation.time,
          guests: reservation.guests,
          table: reservation.table,
          restaurantName: "Kraken Restaurant",
          restaurantAddress: "Ica, Perú",
        },
      )

      setSharedReservationId(sharedReservation.id)

      // Crear chat si está habilitado
      if (createChat) {
        const chatRoom = createChatRoom(sharedReservation.id, "user_current", "Usuario Actual")

        // Añadir participantes al chat
        allGuests.forEach((guest) => {
          addParticipantToChat(sharedReservation.id, {
            id: `guest_${guest.name.replace(/\s+/g, "_").toLowerCase()}`,
            name: guest.name,
            email: guest.email,
            role: "guest",
          })
        })
      }

      // Enviar invitaciones
      await sendInvitations(sharedReservation.id, "both")

      setShareResult({
        success: true,
        message: `Invitación enviada a ${allGuests.length} persona${allGuests.length > 1 ? "s" : ""}${createChat ? " y chat creado" : ""}`,
      })
    } catch (error) {
      setShareResult({ success: false, message: "Error al compartir la reserva" })
    } finally {
      setIsSharing(false)
    }
  }

  const handleNativeShare = async () => {
    if (sharedReservationId) {
      const success = await shareNative(sharedReservationId)
      if (!success) {
        // Fallback a copiar enlace
        const copied = await copyLink(sharedReservationId)
        setShareResult({
          success: copied,
          message: copied ? "Enlace copiado al portapapeles" : "Error al copiar enlace",
        })
      }
    }
  }

  const handleCopyLink = async () => {
    if (sharedReservationId) {
      const success = await copyLink(sharedReservationId)
      setShareResult({
        success,
        message: success ? "Enlace copiado al portapapeles" : "Error al copiar enlace",
      })
    }
  }

  const resetModal = () => {
    setSelectedContacts([])
    setCustomGuests([])
    setNewGuest({ name: "", email: "", phone: "" })
    setPersonalMessage("")
    setShareResult(null)
    setSharedReservationId(null)
    setCreateChat(true)
  }

  const handleClose = () => {
    resetModal()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Share2 className="mr-2 h-5 w-5" />
            Compartir Reserva
          </DialogTitle>
          <DialogDescription>
            Invita a familiares y amigos a tu reserva en Kraken Restaurant el {reservation.date} a las{" "}
            {reservation.time}
          </DialogDescription>
        </DialogHeader>

        {shareResult && (
          <Alert className={shareResult.success ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}>
            <AlertDescription className={shareResult.success ? "text-green-800" : "text-red-800"}>
              {shareResult.message}
            </AlertDescription>
          </Alert>
        )}

        {!sharedReservationId ? (
          <Tabs defaultValue="contacts" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="contacts">Contactos</TabsTrigger>
              <TabsTrigger value="groups">Grupos</TabsTrigger>
              <TabsTrigger value="custom">Añadir Nuevo</TabsTrigger>
            </TabsList>

            <TabsContent value="contacts" className="space-y-4">
              <div className="space-y-2">
                <Label>Selecciona contactos para invitar</Label>
                <div className="max-h-60 overflow-y-auto space-y-2">
                  {contacts.map((contact) => (
                    <div key={contact.id} className="flex items-center space-x-3 p-2 border rounded-lg">
                      <Checkbox
                        id={contact.id}
                        checked={selectedContacts.includes(contact.id)}
                        onCheckedChange={() => handleContactToggle(contact.id)}
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <Label htmlFor={contact.id} className="font-medium">
                            {contact.name}
                          </Label>
                          {contact.isFavorite && <Badge variant="secondary">Favorito</Badge>}
                        </div>
                        <div className="text-sm text-gray-500 space-x-4">
                          {contact.email && (
                            <span className="flex items-center">
                              <Mail className="h-3 w-3 mr-1" />
                              {contact.email}
                            </span>
                          )}
                          {contact.phone && (
                            <span className="flex items-center">
                              <Phone className="h-3 w-3 mr-1" />
                              {contact.phone}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="groups" className="space-y-4">
              <div className="space-y-2">
                <Label>Selecciona un grupo completo</Label>
                <div className="space-y-2">
                  {shareGroups.map((group) => (
                    <div key={group.id} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{group.name}</h4>
                          <p className="text-sm text-gray-500">{group.description}</p>
                          <p className="text-xs text-gray-400">{group.members.length} miembros</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => handleGroupSelect(group.id)}>
                          <Users className="h-4 w-4 mr-2" />
                          Seleccionar Grupo
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="custom" className="space-y-4">
              <div className="space-y-4">
                <Label>Añadir invitado personalizado</Label>
                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <Label htmlFor="guest-name">Nombre *</Label>
                    <Input
                      id="guest-name"
                      value={newGuest.name}
                      onChange={(e) => setNewGuest({ ...newGuest, name: e.target.value })}
                      placeholder="Nombre completo"
                    />
                  </div>
                  <div>
                    <Label htmlFor="guest-email">Email</Label>
                    <Input
                      id="guest-email"
                      type="email"
                      value={newGuest.email}
                      onChange={(e) => setNewGuest({ ...newGuest, email: e.target.value })}
                      placeholder="email@ejemplo.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="guest-phone">Teléfono</Label>
                    <Input
                      id="guest-phone"
                      value={newGuest.phone}
                      onChange={(e) => setNewGuest({ ...newGuest, phone: e.target.value })}
                      placeholder="+51 987 654 321"
                    />
                  </div>
                  <Button onClick={addCustomGuest} disabled={!newGuest.name.trim()}>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Añadir Invitado
                  </Button>
                </div>

                {customGuests.length > 0 && (
                  <div className="space-y-2">
                    <Label>Invitados añadidos</Label>
                    {customGuests.map((guest, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div>
                          <p className="font-medium">{guest.name}</p>
                          <p className="text-sm text-gray-500">
                            {guest.email} {guest.phone && `• ${guest.phone}`}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => removeCustomGuest(index)}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        ) : (
          <div className="space-y-4">
            <div className="text-center">
              <CheckCircle className="mx-auto h-12 w-12 text-green-600 mb-3" />
              <h3 className="text-lg font-medium text-green-800">¡Reserva Compartida!</h3>
              <p className="text-sm text-gray-600">
                Tu reserva ha sido compartida exitosamente{createChat && " y se ha creado un chat grupal"}
              </p>
            </div>

            <div className="flex space-x-2">
              <Button onClick={handleNativeShare} className="flex-1">
                <Share2 className="h-4 w-4 mr-2" />
                Compartir Más
              </Button>
              <Button variant="outline" onClick={handleCopyLink} className="flex-1">
                <Copy className="h-4 w-4 mr-2" />
                Copiar Enlace
              </Button>
            </div>
          </div>
        )}

        {!sharedReservationId && (
          <>
            <div className="space-y-2">
              <Label htmlFor="personal-message">Mensaje personal (opcional)</Label>
              <Textarea
                id="personal-message"
                value={personalMessage}
                onChange={(e) => setPersonalMessage(e.target.value)}
                placeholder="¡Espero verte en la cena! Será una noche increíble..."
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="create-chat" checked={createChat} onCheckedChange={setCreateChat} />
              <Label htmlFor="create-chat" className="flex items-center">
                <MessageCircle className="h-4 w-4 mr-2" />
                Crear chat grupal para coordinar detalles
              </Label>
            </div>

            <div className="bg-blue-50 p-3 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">Resumen de invitación</h4>
              <div className="text-sm text-blue-700 space-y-1">
                <p>
                  <strong>Fecha:</strong> {reservation.date}
                </p>
                <p>
                  <strong>Hora:</strong> {reservation.time}
                </p>
                <p>
                  <strong>Mesa:</strong> {reservation.table}
                </p>
                <p>
                  <strong>Invitados seleccionados:</strong> {selectedContacts.length + customGuests.length}
                </p>
                {createChat && (
                  <p>
                    <strong>Chat grupal:</strong> Se creará automáticamente
                  </p>
                )}
              </div>
            </div>
          </>
        )}

        <DialogFooter>
          {!sharedReservationId ? (
            <>
              <Button variant="outline" onClick={handleClose}>
                Cancelar
              </Button>
              <Button
                onClick={handleShare}
                disabled={isSharing || (selectedContacts.length === 0 && customGuests.length === 0)}
              >
                {isSharing ? (
                  <>
                    <Clock className="h-4 w-4 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Enviar Invitaciones
                  </>
                )}
              </Button>
            </>
          ) : (
            <Button onClick={handleClose}>Cerrar</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

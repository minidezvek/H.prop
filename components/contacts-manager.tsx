"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Users, UserPlus, Mail, Phone, Star, Edit, Trash2, Plus } from "lucide-react"
import { useShareReservation } from "@/hooks/use-share-reservation"
import { addContact, saveContacts, saveShareGroups, type ShareGroup } from "@/lib/share-service"

export default function ContactsManager() {
  const { contacts, shareGroups, loadData } = useShareReservation()
  const [isAddContactOpen, setIsAddContactOpen] = useState(false)
  const [isAddGroupOpen, setIsAddGroupOpen] = useState(false)
  const [newContact, setNewContact] = useState({ name: "", email: "", phone: "", isFavorite: false })
  const [newGroup, setNewGroup] = useState({ name: "", description: "", memberIds: [] as string[] })

  const handleAddContact = () => {
    if (newContact.name.trim()) {
      addContact(newContact)
      setNewContact({ name: "", email: "", phone: "", isFavorite: false })
      setIsAddContactOpen(false)
      loadData()
    }
  }

  const handleToggleFavorite = (contactId: string) => {
    const updatedContacts = contacts.map((contact) =>
      contact.id === contactId ? { ...contact, isFavorite: !contact.isFavorite } : contact,
    )
    saveContacts(updatedContacts)
    loadData()
  }

  const handleDeleteContact = (contactId: string) => {
    const updatedContacts = contacts.filter((contact) => contact.id !== contactId)
    saveContacts(updatedContacts)
    loadData()
  }

  const handleAddGroup = () => {
    if (newGroup.name.trim()) {
      const selectedMembers = contacts.filter((contact) => newGroup.memberIds.includes(contact.id))
      const group: ShareGroup = {
        id: `group_${Date.now()}`,
        name: newGroup.name,
        description: newGroup.description,
        members: selectedMembers,
        createdAt: new Date().toISOString(),
        isDefault: false,
      }

      const updatedGroups = [...shareGroups, group]
      saveShareGroups(updatedGroups)
      setNewGroup({ name: "", description: "", memberIds: [] })
      setIsAddGroupOpen(false)
      loadData()
    }
  }

  const handleToggleGroupMember = (contactId: string) => {
    setNewGroup((prev) => ({
      ...prev,
      memberIds: prev.memberIds.includes(contactId)
        ? prev.memberIds.filter((id) => id !== contactId)
        : [...prev.memberIds, contactId],
    }))
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="contacts" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="contacts">Contactos</TabsTrigger>
          <TabsTrigger value="groups">Grupos</TabsTrigger>
        </TabsList>

        <TabsContent value="contacts" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center">
                <Users className="mr-2 h-5 w-5 text-blue-600" />
                Mis Contactos ({contacts.length})
              </CardTitle>
              <Dialog open={isAddContactOpen} onOpenChange={setIsAddContactOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Añadir Contacto
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Añadir Nuevo Contacto</DialogTitle>
                    <DialogDescription>
                      Añade un contacto para poder invitarlo fácilmente a tus reservas.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="contact-name">Nombre *</Label>
                      <Input
                        id="contact-name"
                        value={newContact.name}
                        onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                        placeholder="Nombre completo"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact-email">Email</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        value={newContact.email}
                        onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                        placeholder="email@ejemplo.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact-phone">Teléfono</Label>
                      <Input
                        id="contact-phone"
                        value={newContact.phone}
                        onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                        placeholder="+51 987 654 321"
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="contact-favorite"
                        checked={newContact.isFavorite}
                        onChange={(e) => setNewContact({ ...newContact, isFavorite: e.target.checked })}
                        className="rounded"
                      />
                      <Label htmlFor="contact-favorite">Marcar como favorito</Label>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddContactOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleAddContact} disabled={!newContact.name.trim()}>
                      Añadir Contacto
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {contacts.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                  <p className="text-gray-500">No tienes contactos añadidos</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {contacts.map((contact) => (
                    <div key={contact.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="font-medium text-blue-800">{contact.name.charAt(0).toUpperCase()}</span>
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{contact.name}</span>
                            {contact.isFavorite && (
                              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                                <Star className="h-3 w-3 mr-1" />
                                Favorito
                              </Badge>
                            )}
                          </div>
                          <div className="text-sm text-gray-500 space-y-1">
                            {contact.email && (
                              <div className="flex items-center">
                                <Mail className="h-3 w-3 mr-1" />
                                {contact.email}
                              </div>
                            )}
                            {contact.phone && (
                              <div className="flex items-center">
                                <Phone className="h-3 w-3 mr-1" />
                                {contact.phone}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleToggleFavorite(contact.id)}
                          className={contact.isFavorite ? "text-yellow-600" : "text-gray-400"}
                        >
                          <Star className="h-4 w-4" fill={contact.isFavorite ? "currentColor" : "none"} />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteContact(contact.id)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="groups" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center">
                <Users className="mr-2 h-5 w-5 text-blue-600" />
                Grupos ({shareGroups.length})
              </CardTitle>
              <Dialog open={isAddGroupOpen} onOpenChange={setIsAddGroupOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Crear Grupo
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Crear Nuevo Grupo</DialogTitle>
                    <DialogDescription>Crea un grupo para invitar fácilmente a múltiples personas.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="group-name">Nombre del grupo *</Label>
                      <Input
                        id="group-name"
                        value={newGroup.name}
                        onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                        placeholder="Ej: Familia, Amigos del trabajo..."
                      />
                    </div>
                    <div>
                      <Label htmlFor="group-description">Descripción</Label>
                      <Input
                        id="group-description"
                        value={newGroup.description}
                        onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                        placeholder="Descripción opcional del grupo"
                      />
                    </div>
                    <div>
                      <Label>Seleccionar miembros</Label>
                      <div className="max-h-60 overflow-y-auto space-y-2 mt-2">
                        {contacts.map((contact) => (
                          <div key={contact.id} className="flex items-center space-x-3 p-2 border rounded">
                            <input
                              type="checkbox"
                              id={`group-member-${contact.id}`}
                              checked={newGroup.memberIds.includes(contact.id)}
                              onChange={() => handleToggleGroupMember(contact.id)}
                              className="rounded"
                            />
                            <Label htmlFor={`group-member-${contact.id}`} className="flex-1">
                              <div className="flex items-center space-x-2">
                                <span className="font-medium">{contact.name}</span>
                                {contact.isFavorite && <Star className="h-3 w-3 text-yellow-500" />}
                              </div>
                              <div className="text-sm text-gray-500">
                                {contact.email} {contact.phone && `• ${contact.phone}`}
                              </div>
                            </Label>
                          </div>
                        ))}
                      </div>
                      <p className="text-sm text-gray-500 mt-2">
                        {newGroup.memberIds.length} miembro{newGroup.memberIds.length !== 1 ? "s" : ""} seleccionado
                        {newGroup.memberIds.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddGroupOpen(false)}>
                      Cancelar
                    </Button>
                    <Button
                      onClick={handleAddGroup}
                      disabled={!newGroup.name.trim() || newGroup.memberIds.length === 0}
                    >
                      Crear Grupo
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {shareGroups.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="mx-auto h-12 w-12 text-gray-300 mb-3" />
                  <p className="text-gray-500">No tienes grupos creados</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {shareGroups.map((group) => (
                    <div key={group.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium">{group.name}</h3>
                            {group.isDefault && (
                              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                                Por defecto
                              </Badge>
                            )}
                          </div>
                          {group.description && <p className="text-sm text-gray-500 mt-1">{group.description}</p>}
                          <p className="text-xs text-gray-400 mt-1">
                            {group.members.length} miembro{group.members.length !== 1 ? "s" : ""}
                          </p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                          {!group.isDefault && (
                            <Button variant="ghost" size="icon">
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          )}
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {group.members.slice(0, 5).map((member) => (
                          <Badge key={member.id} variant="outline" className="text-xs">
                            {member.name}
                          </Badge>
                        ))}
                        {group.members.length > 5 && (
                          <Badge variant="outline" className="text-xs">
                            +{group.members.length - 5} más
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Users } from "lucide-react"
import { useChat } from "@/hooks/use-chat"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import ReservationChat from "@/components/reservation-chat"

interface ChatPreviewProps {
  sharedReservationId: string
  currentUserId: string
  currentUserName: string
  reservationDetails: {
    date: string
    time: string
    guests: number
    table: string
  }
}

export default function ChatPreview({
  sharedReservationId,
  currentUserId,
  currentUserName,
  reservationDetails,
}: ChatPreviewProps) {
  const { chatRoom, unreadCount } = useChat(sharedReservationId, currentUserId, currentUserName)
  const [isOpen, setIsOpen] = useState(false)

  const lastMessage = chatRoom?.messages[chatRoom.messages.length - 1]
  const participantCount = chatRoom?.participants.length || 0

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="relative">
          <MessageCircle className="h-4 w-4 mr-2" />
          Chat
          {unreadCount > 0 && (
            <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="flex items-center justify-between">
            <span>Chat de la Reserva</span>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                {participantCount} participantes
              </div>
              {lastMessage && (
                <div>
                  Último mensaje:{" "}
                  {new Date(lastMessage.timestamp).toLocaleTimeString("es-ES", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              )}
            </div>
          </DialogTitle>
        </DialogHeader>
        <div className="p-6 pt-0">
          <ReservationChat
            sharedReservationId={sharedReservationId}
            currentUserId={currentUserId}
            currentUserName={currentUserName}
            reservationDetails={reservationDetails}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"

export default function AccessibilityToggle() {
  const [isAccessible, setIsAccessible] = useState(false)

  const toggleAccessibility = () => {
    setIsAccessible(!isAccessible)

    // Apply accessibility changes to the document
    if (!isAccessible) {
      document.documentElement.classList.add("accessible-mode")
      document.documentElement.style.fontSize = "120%"
    } else {
      document.documentElement.classList.remove("accessible-mode")
      document.documentElement.style.fontSize = "100%"
    }
  }

  return (
    <Button
      variant={isAccessible ? "default" : "outline"}
      size="icon"
      onClick={toggleAccessibility}
      title="Modo accesible"
      aria-label="Activar modo accesible para adultos mayores"
    >
      <Eye size={20} />
    </Button>
  )
}

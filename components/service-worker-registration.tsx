"use client"

import { useEffect } from "react"
import { syncOfflineData } from "@/lib/sync-service"

export default function ServiceWorkerRegistration() {
  useEffect(() => {
    if ("serviceWorker" in navigator && "SyncManager" in window) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/service-worker.js")
          .then((registration) => {
            console.log("Service Worker registrado con éxito:", registration)

            // Configurar sincronización cuando la conexión se restablezca
            navigator.serviceWorker.ready.then((registration) => {
              // Registrar un evento de sincronización
              registration.sync.register("sync-data").catch((error) => {
                console.error("Error registrando sync:", error)
              })
            })

            // Manejar cambios en la conexión
            window.addEventListener("online", async () => {
              console.log("Conexión restablecida, sincronizando datos...")
              await syncOfflineData()
            })
          })
          .catch((error) => {
            console.error("Error al registrar el Service Worker:", error)
          })
      })
    }
  }, [])

  return null
}

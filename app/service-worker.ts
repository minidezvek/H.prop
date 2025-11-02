/// <reference lib="webworker" />

// Este archivo se compilará y se servirá como un Service Worker
// que manejará el caché y las solicitudes offline

const CACHE_NAME = "kraken-restaurant-cache-v1"

// Lista de recursos que queremos cachear para uso offline
const STATIC_ASSETS = [
  "/",
  "/menu",
  "/reservar",
  "/perfil",
  "/chat",
  "/icon-192x192.png",
  "/icon-512x512.png",
  "/placeholder.svg",
]

// Evento de instalación - cachea recursos estáticos
self.addEventListener("install", (event: any) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS)
    }),
  )
  // Forzar al service worker a activarse inmediatamente
  self.skipWaiting()
})

// Evento de activación - limpia caches antiguos
self.addEventListener("activate", (event: any) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(cacheNames.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)))
    }),
  )
  // Tomar control de clientes no controlados (páginas abiertas)
  self.clients.claim()
})

// Estrategia de caché: Network First, fallback to Cache
self.addEventListener("fetch", (event: any) => {
  // Solo manejamos solicitudes GET
  if (event.request.method !== "GET") return

  // Ignoramos solicitudes a la API
  if (event.request.url.includes("/api/")) {
    return
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Si la respuesta es válida, la clonamos y la guardamos en caché
        if (response.status === 200) {
          const responseClone = response.clone()
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone)
          })
        }
        return response
      })
      .catch(() => {
        // Si la red falla, intentamos obtener del caché
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse
          }

          // Si no está en caché y es una solicitud de página, devolvemos la página offline
          if (event.request.headers.get("accept")?.includes("text/html")) {
            return caches.match("/offline")
          }

          // Para otros recursos, devolvemos un error
          return new Response("Sin conexión a Internet", {
            status: 503,
            statusText: "Sin conexión a Internet",
          })
        })
      }),
  )
})

// Evento de sincronización en segundo plano
self.addEventListener("sync", (event: any) => {
  if (event.tag === "sync-data") {
    event.waitUntil(syncData())
  }
})

// Función para sincronizar datos
async function syncData() {
  // En una implementación real, aquí sincronizarías los datos
  // con el servidor cuando la conexión se restablezca
  console.log("Sincronizando datos en segundo plano...")
}

// ===== NOTIFICACIONES PUSH =====

// Evento push - recibe notificaciones push del servidor
self.addEventListener("push", (event: any) => {
  if (!event.data) return

  try {
    const data = event.data.json()
    const options = {
      body: data.body,
      icon: data.icon || "/icon-192x192.png",
      badge: "/icon-192x192.png",
      vibrate: [100, 50, 100],
      data: {
        url: data.url || "/",
        dateOfArrival: Date.now(),
        primaryKey: 1,
      },
      actions: data.actions || [],
    }

    event.waitUntil(self.registration.showNotification(data.title, options))
  } catch (error) {
    // Si no es JSON, mostramos el texto plano
    const text = event.data.text()
    event.waitUntil(
      self.registration.showNotification("Kraken Restaurant", {
        body: text,
        icon: "/icon-192x192.png",
        badge: "/icon-192x192.png",
      }),
    )
  }
})

// Evento notificationclick - maneja clics en las notificaciones
self.addEventListener("notificationclick", (event: any) => {
  event.notification.close()

  // Obtener la URL a la que dirigir al usuario
  const urlToOpen = event.notification.data?.url || "/"

  // Verificar si ya hay una ventana abierta con esa URL
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === urlToOpen && "focus" in client) {
          return client.focus()
        }
      }
      // Si no hay ventana abierta, abrir una nueva
      if (self.clients.openWindow) {
        return self.clients.openWindow(urlToOpen)
      }
    }),
  )
})

// Asegurarnos de que TypeScript reconozca esto como un módulo
export {}

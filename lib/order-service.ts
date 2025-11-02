"use client"

// Tipos básicos
export interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
}

export interface Order {
  id: string
  items: OrderItem[]
  total: number
  status: string
  createdAt: string
  deliveryMethod: string
}

// Función simple para crear pedido
export const createSimpleOrder = (items: OrderItem[], total: number, deliveryMethod: string): string => {
  const orderId = `KRK${Date.now()}`

  const order: Order = {
    id: orderId,
    items,
    total,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    deliveryMethod,
  }

  // Guardar en localStorage
  try {
    const orders = JSON.parse(localStorage.getItem("kraken_orders") || "[]")
    orders.unshift(order)
    localStorage.setItem("kraken_orders", JSON.stringify(orders))
    localStorage.setItem("kraken_last_order", JSON.stringify(order))
    console.log("✅ Order saved:", orderId)
    return orderId
  } catch (error) {
    console.error("❌ Error saving order:", error)
    return orderId
  }
}

// Función para obtener pedido
export const getSimpleOrder = (orderId: string): Order | null => {
  try {
    const orders = JSON.parse(localStorage.getItem("kraken_orders") || "[]")
    const order = orders.find((o: Order) => o.id === orderId)

    if (!order) {
      // Buscar en backup
      const lastOrder = JSON.parse(localStorage.getItem("kraken_last_order") || "null")
      if (lastOrder && lastOrder.id === orderId) {
        return lastOrder
      }
    }

    return order || null
  } catch (error) {
    console.error("❌ Error getting order:", error)
    return null
  }
}

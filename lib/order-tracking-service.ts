// Tipos de datos
export interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  image?: string
}

export interface Order {
  id: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  createdAt: string
  estimatedDeliveryTime: string
  deliveryMethod: string
  paymentMethod: string
  trackingUpdates: TrackingUpdate[]
}

export enum OrderStatus {
  RECEIVED = "received",
  PREPARING = "preparing",
  READY = "ready",
  DELIVERING = "delivering",
  COMPLETED = "completed",
  CANCELLED = "cancelled",
}

export interface TrackingUpdate {
  status: OrderStatus
  timestamp: string
  message: string
}

// Almacenamiento local
const ORDERS_STORAGE_KEY = "kraken_orders"
const CURRENT_ORDER_KEY = "kraken_current_order"

// Función para generar un ID único más simple
const generateOrderId = () => {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 1000)
  return `KRK${timestamp}${random}`
}

// Función para calcular tiempo estimado basado en método de entrega
const calculateEstimatedTime = (deliveryMethod: string): string => {
  const now = new Date()
  const estimatedMinutes = deliveryMethod === "delivery" ? 45 : 30
  now.setMinutes(now.getMinutes() + estimatedMinutes)
  return now.toISOString()
}

// Función para obtener todos los pedidos
export const getOrders = (): Order[] => {
  if (typeof window === "undefined") return []

  try {
    const ordersJson = localStorage.getItem(ORDERS_STORAGE_KEY)
    return ordersJson ? JSON.parse(ordersJson) : []
  } catch (error) {
    console.error("Error reading orders:", error)
    return []
  }
}

// Función para guardar todos los pedidos
const saveOrders = (orders: Order[]): void => {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
    console.log("✅ Orders saved successfully. Total orders:", orders.length)
  } catch (error) {
    console.error("❌ Error saving orders:", error)
  }
}

// Función para guardar el pedido actual (backup)
const saveCurrentOrder = (order: Order): void => {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(CURRENT_ORDER_KEY, JSON.stringify(order))
    console.log("✅ Current order saved as backup:", order.id)
  } catch (error) {
    console.error("❌ Error saving current order:", error)
  }
}

// Función para obtener el pedido actual (backup)
export const getCurrentOrder = (): Order | null => {
  if (typeof window === "undefined") return null

  try {
    const orderJson = localStorage.getItem(CURRENT_ORDER_KEY)
    return orderJson ? JSON.parse(orderJson) : null
  } catch (error) {
    console.error("Error reading current order:", error)
    return null
  }
}

// Función para crear un nuevo pedido
export const createOrder = (orderData: {
  items: OrderItem[]
  total: number
  deliveryMethod: string
  paymentMethod: string
}): string => {
  console.log("🚀 Starting order creation...")

  const { items, total, deliveryMethod, paymentMethod } = orderData
  const orderId = generateOrderId()

  console.log("📝 Generated order ID:", orderId)

  // Crear nuevo pedido
  const newOrder: Order = {
    id: orderId,
    items,
    total,
    status: OrderStatus.RECEIVED,
    createdAt: new Date().toISOString(),
    estimatedDeliveryTime: calculateEstimatedTime(deliveryMethod),
    deliveryMethod,
    paymentMethod,
    trackingUpdates: [
      {
        status: OrderStatus.RECEIVED,
        timestamp: new Date().toISOString(),
        message: "Tu pedido ha sido recibido y confirmado.",
      },
    ],
  }

  console.log("📦 Created order object:", newOrder)

  // Guardar en ambos lugares para mayor seguridad
  const orders = getOrders()
  orders.unshift(newOrder) // Añadir al principio
  saveOrders(orders)
  saveCurrentOrder(newOrder) // Backup adicional

  // Verificar que se guardó correctamente
  const savedOrder = getOrderById(orderId)
  if (savedOrder) {
    console.log("✅ Order verified in storage:", savedOrder.id)
  } else {
    console.error("❌ Order NOT found after saving!")
  }

  // Iniciar simulación después de un delay
  setTimeout(() => {
    simulateOrderProgress(orderId)
  }, 10000) // 10 segundos

  return orderId
}

// Función para obtener un pedido por ID
export const getOrderById = (orderId: string): Order | undefined => {
  console.log("🔍 Looking for order:", orderId)

  if (!orderId) {
    console.log("❌ No order ID provided")
    return undefined
  }

  // Primero buscar en la lista principal
  const orders = getOrders()
  console.log(
    "📋 Available orders:",
    orders.map((o) => o.id),
  )

  let order = orders.find((o) => o.id === orderId)

  // Si no se encuentra, buscar en el backup
  if (!order) {
    console.log("🔄 Not found in main list, checking backup...")
    const currentOrder = getCurrentOrder()
    if (currentOrder && currentOrder.id === orderId) {
      order = currentOrder
      console.log("✅ Found in backup!")
    }
  }

  if (order) {
    console.log("✅ Order found:", order.id, "Status:", order.status)
  } else {
    console.log("❌ Order not found anywhere")
  }

  return order
}

// Función para actualizar el estado de un pedido
export const updateOrderStatus = (orderId: string, newStatus: OrderStatus, message?: string): Order | undefined => {
  console.log("🔄 Updating order status:", orderId, "to", newStatus)

  const orders = getOrders()
  const orderIndex = orders.findIndex((order) => order.id === orderId)

  if (orderIndex === -1) {
    console.log("❌ Order not found for update:", orderId)
    return undefined
  }

  const order = orders[orderIndex]
  order.status = newStatus

  // Añadir actualización de seguimiento
  order.trackingUpdates.push({
    status: newStatus,
    timestamp: new Date().toISOString(),
    message: message || getDefaultStatusMessage(newStatus),
  })

  // Actualizar tiempo estimado si es necesario
  if (newStatus === OrderStatus.PREPARING) {
    const now = new Date()
    const additionalMinutes = order.deliveryMethod === "delivery" ? 30 : 20
    now.setMinutes(now.getMinutes() + additionalMinutes)
    order.estimatedDeliveryTime = now.toISOString()
  }

  // Guardar cambios
  orders[orderIndex] = order
  saveOrders(orders)

  // Actualizar backup si es el pedido actual
  const currentOrder = getCurrentOrder()
  if (currentOrder && currentOrder.id === orderId) {
    saveCurrentOrder(order)
  }

  console.log("✅ Order status updated successfully")
  return order
}

// Mensajes predeterminados para cada estado
const getDefaultStatusMessage = (status: OrderStatus): string => {
  switch (status) {
    case OrderStatus.RECEIVED:
      return "Tu pedido ha sido recibido y confirmado."
    case OrderStatus.PREPARING:
      return "¡Tu pedido está siendo preparado en nuestra cocina!"
    case OrderStatus.READY:
      return "¡Tu pedido está listo para recoger o entregar!"
    case OrderStatus.DELIVERING:
      return "¡Tu pedido está en camino a tu ubicación!"
    case OrderStatus.COMPLETED:
      return "¡Tu pedido ha sido entregado. ¡Buen provecho!"
    case OrderStatus.CANCELLED:
      return "Tu pedido ha sido cancelado."
    default:
      return "Actualización de estado del pedido."
  }
}

// Función para obtener pedidos por estado
export const getOrdersByStatus = (status?: OrderStatus): Order[] => {
  const orders = getOrders()

  if (!status) return orders

  return orders.filter((order) => order.status === status)
}

// Función para obtener pedidos activos (no completados ni cancelados)
export const getActiveOrders = (): Order[] => {
  const orders = getOrders()
  return orders.filter((order) => order.status !== OrderStatus.COMPLETED && order.status !== OrderStatus.CANCELLED)
}

// Función para simular actualizaciones automáticas de estado
export const simulateOrderProgress = (orderId: string): void => {
  const order = getOrderById(orderId)
  if (!order) {
    console.log("❌ Cannot simulate progress for non-existent order:", orderId)
    return
  }

  const statusSequence = [
    OrderStatus.RECEIVED,
    OrderStatus.PREPARING,
    OrderStatus.READY,
    ...(order.deliveryMethod === "delivery" ? [OrderStatus.DELIVERING] : []),
    OrderStatus.COMPLETED,
  ]

  const currentIndex = statusSequence.indexOf(order.status)

  if (currentIndex < statusSequence.length - 1) {
    const nextStatus = statusSequence[currentIndex + 1]
    const delay = 15000 + Math.random() * 10000 // 15-25 segundos

    console.log(`⏰ Scheduling status update for ${orderId} to ${nextStatus} in ${delay}ms`)

    setTimeout(() => {
      updateOrderStatus(orderId, nextStatus)
      simulateOrderProgress(orderId)
    }, delay)
  }
}

// Función para limpiar storage (útil para debugging)
export const clearAllOrders = (): void => {
  if (typeof window === "undefined") return

  localStorage.removeItem(ORDERS_STORAGE_KEY)
  localStorage.removeItem(CURRENT_ORDER_KEY)
  console.log("🧹 All orders cleared from storage")
}

// Función para debug - mostrar todo el storage
export const debugStorage = (): void => {
  if (typeof window === "undefined") return

  console.log("🔍 DEBUG STORAGE:")
  console.log("Orders:", localStorage.getItem(ORDERS_STORAGE_KEY))
  console.log("Current Order:", localStorage.getItem(CURRENT_ORDER_KEY))
}

"use client"

import { useState, useEffect } from "react"
import { type Order, OrderStatus, getOrderById, simulateOrderProgress } from "@/lib/order-tracking-service"

export function useOrderTracking(orderId: string) {
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Cargar el pedido inicialmente
  useEffect(() => {
    const fetchOrder = () => {
      try {
        const orderData = getOrderById(orderId)
        if (orderData) {
          setOrder(orderData)
        } else {
          setError("Pedido no encontrado")
        }
      } catch (err) {
        setError("Error al cargar el pedido")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
  }, [orderId])

  // Configurar polling para actualizaciones en tiempo real
  useEffect(() => {
    if (!order || order.status === OrderStatus.COMPLETED || order.status === OrderStatus.CANCELLED) {
      return
    }

    // Polling cada 10 segundos
    const intervalId = setInterval(() => {
      const updatedOrder = getOrderById(orderId)
      if (updatedOrder) {
        setOrder(updatedOrder)
      }
    }, 10000)

    // Iniciar simulación de progreso para demo
    simulateOrderProgress(orderId)

    return () => clearInterval(intervalId)
  }, [order, orderId])

  // Calcular tiempo restante
  const getRemainingTime = (): string => {
    if (!order) return "Calculando..."

    const now = new Date()
    const estimatedTime = new Date(order.estimatedDeliveryTime)

    if (now > estimatedTime) {
      return "¡Llegando en cualquier momento!"
    }

    const diffMs = estimatedTime.getTime() - now.getTime()
    const diffMins = Math.round(diffMs / 60000)

    if (diffMins <= 1) {
      return "Menos de 1 minuto"
    }

    return `${diffMins} minutos`
  }

  // Calcular progreso en porcentaje
  const getProgressPercentage = (): number => {
    if (!order) return 0

    const statusValues = {
      [OrderStatus.RECEIVED]: 0,
      [OrderStatus.PREPARING]: 25,
      [OrderStatus.READY]: 50,
      [OrderStatus.DELIVERING]: 75,
      [OrderStatus.COMPLETED]: 100,
      [OrderStatus.CANCELLED]: 0,
    }

    return statusValues[order.status] || 0
  }

  return {
    order,
    loading,
    error,
    getRemainingTime,
    getProgressPercentage,
  }
}

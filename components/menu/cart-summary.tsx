"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, Clock, Smartphone, Settings, CreditCard, ArrowLeft, ArrowRight } from "lucide-react"
import Image from "next/image"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { createSimpleOrder } from "@/lib/order-service"
import OrderProgressBar from "@/components/order-progress-bar"

export default function CartSummary() {
  const [currentStep, setCurrentStep] = useState(1)
  const [deliveryMethod, setDeliveryMethod] = useState("pickup")
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [isProcessing, setIsProcessing] = useState(false)
  const [showDebug, setShowDebug] = useState(false)
  const router = useRouter()

  // Mock cart items
  const cartItems = [
    {
      id: 3,
      name: "Ceviche Clásico",
      price: 38,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=60&h=60&fit=crop",
    },
    {
      id: 5,
      name: "Pulpo al Olivo",
      price: 45,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=60&h=60&fit=crop",
    },
  ]

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const delivery = deliveryMethod === "delivery" ? 5 : 0
  const total = subtotal + delivery

  // Mantener efectivo como predeterminado cuando cambia el método de entrega
  useEffect(() => {
    setPaymentMethod("cash")
  }, [deliveryMethod])

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleCheckout = async () => {
    if (!paymentMethod) {
      alert("Por favor selecciona un método de pago")
      return
    }

    setIsProcessing(true)
    setCurrentStep(4) // Ir al paso "Finalizando"

    try {
      console.log("🚀 Iniciando proceso de pedido...")

      // Simular procesamiento
      await new Promise((resolve) => setTimeout(resolve, 3000))

      // Crear pedido simple
      const orderId = createSimpleOrder(cartItems, total, deliveryMethod, paymentMethod)

      console.log("✅ Pedido creado:", orderId)

      // Redirigir a página de éxito simple
      router.push(`/pedido-exitoso?id=${orderId}`)
    } catch (error) {
      console.error("❌ Error:", error)
      alert("Error al procesar el pedido")
      setCurrentStep(3) // Volver al paso anterior si hay error
    } finally {
      setIsProcessing(false)
    }
  }

  const clearStorage = () => {
    localStorage.removeItem("kraken_orders")
    localStorage.removeItem("kraken_last_order")
    alert("Storage limpiado")
  }

  const getPaymentText = () => {
    if (deliveryMethod === "pickup") {
      return "Pagar al recoger"
    } else {
      return "Pagar al recibir"
    }
  }

  const canProceedToNext = () => {
    switch (currentStep) {
      case 1:
        return cartItems.length > 0 && deliveryMethod
      case 2:
        return true // Siempre puede proceder desde confirmación
      case 3:
        return paymentMethod !== ""
      default:
        return false
    }
  }

  return (
    <div className="space-y-6">
      {/* Barra de Progreso */}
      <OrderProgressBar currentStep={currentStep} />

      {/* Debug Panel */}
      {showDebug && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-4">
            <h4 className="font-medium text-yellow-800 mb-2">Debug Tools</h4>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => console.log(localStorage.getItem("kraken_orders"))}>
                Ver Pedidos
              </Button>
              <Button size="sm" variant="outline" onClick={clearStorage}>
                Limpiar
              </Button>
              <Button size="sm" variant="outline" onClick={() => setCurrentStep(1)}>
                Reset Steps
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Paso 1: Seleccionar */}
      {currentStep === 1 && (
        <>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-lg">Tu Pedido</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowDebug(!showDebug)} className="text-gray-400">
                  <Settings size={16} />
                </Button>
              </div>

              {cartItems.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500">Tu carrito está vacío</p>
                  <Button className="mt-4">Ver Menú</Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between pb-4 border-b">
                      <div className="flex items-center">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          width={60}
                          height={60}
                          className="rounded-md mr-3"
                        />
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-500">
                            S/. {item.price.toFixed(2)} x {item.quantity}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <p className="font-medium mr-4">S/. {(item.price * item.quantity).toFixed(2)}</p>
                        <Button variant="ghost" size="icon" className="text-red-500">
                          <Trash2 size={18} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="font-medium text-lg mb-4">Método de Entrega</h3>

              <RadioGroup value={deliveryMethod} onValueChange={setDeliveryMethod} className="space-y-3">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="pickup" id="pickup" />
                  <Label htmlFor="pickup" className="flex items-center">
                    <Clock size={18} className="mr-2 text-blue-600" />
                    Recoger en Restaurante
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="delivery" id="delivery" />
                  <Label htmlFor="delivery" className="flex items-center">
                    <Smartphone size={18} className="mr-2 text-blue-600" />
                    Delivery a Domicilio (+S/. 5.00)
                  </Label>
                </div>
              </RadioGroup>

              {deliveryMethod === "pickup" && (
                <div className="mt-4 bg-blue-50 p-3 rounded-md">
                  <p className="text-sm font-medium">Tiempo estimado de preparación:</p>
                  <p className="text-sm">25-30 minutos</p>
                </div>
              )}

              {deliveryMethod === "delivery" && (
                <div className="mt-4 bg-blue-50 p-3 rounded-md">
                  <p className="text-sm font-medium">Tiempo estimado de entrega:</p>
                  <p className="text-sm">40-50 minutos</p>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {/* Paso 2: Confirmar */}
      {currentStep === 2 && (
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-medium text-lg mb-4 text-center">Confirma tu Pedido</h3>

            <div className="space-y-4 mb-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Resumen del Pedido</h4>
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between py-1">
                    <span>
                      {item.quantity}x {item.name}
                    </span>
                    <span>S/. {(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Método de Entrega</h4>
                <p className="flex items-center">
                  {deliveryMethod === "pickup" ? (
                    <>
                      <Clock size={16} className="mr-2 text-blue-600" />
                      Recoger en Restaurante
                    </>
                  ) : (
                    <>
                      <Smartphone size={16} className="mr-2 text-blue-600" />
                      Delivery a Domicilio
                    </>
                  )}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {deliveryMethod === "pickup" ? "Tiempo estimado: 25-30 min" : "Tiempo estimado: 40-50 min"}
                </p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total a Pagar:</span>
                  <span className="text-xl font-bold text-green-700">S/. {total.toFixed(2)}</span>
                </div>
                {delivery > 0 && (
                  <p className="text-sm text-gray-600 mt-1">Incluye S/. {delivery.toFixed(2)} de delivery</p>
                )}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg">
              <p className="text-sm text-amber-800">
                <strong>Importante:</strong> Revisa que toda la información sea correcta antes de continuar al pago.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Paso 3: Pagar */}
      {currentStep === 3 && (
        <Card className="border-blue-200">
          <CardContent className="pt-6">
            <h3 className="font-medium text-lg mb-2 text-center text-blue-800">Selecciona tu forma de pago</h3>
            <p className="text-sm text-center text-gray-500 mb-6">
              Elige uno de los siguientes métodos para pagar tu pedido
            </p>

            <div className="space-y-3">
              {/* Efectivo - Opción destacada y primera */}
              <Button
                variant={paymentMethod === "cash" ? "default" : "outline"}
                className={`w-full h-auto py-4 flex items-center justify-start px-4 ${
                  paymentMethod === "cash"
                    ? "bg-green-600 hover:bg-green-700 border-green-700 ring-2 ring-green-200"
                    : "border-2 hover:border-green-300"
                }`}
                onClick={() => setPaymentMethod("cash")}
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-2xl">💵</span>
                  </div>
                  <div className="text-left">
                    <div className="font-medium text-lg">Efectivo</div>
                    <div className={`text-sm ${paymentMethod === "cash" ? "text-green-100" : "text-gray-500"}`}>
                      {getPaymentText()}
                    </div>
                  </div>
                </div>
                {paymentMethod === "cash" && (
                  <div className="ml-auto">
                    <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                    </div>
                  </div>
                )}
              </Button>

              {/* Otros métodos de pago en grid */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                <Button
                  variant={paymentMethod === "yape" ? "default" : "outline"}
                  className={`h-auto py-4 flex flex-col items-center justify-center ${
                    paymentMethod === "yape" ? "bg-purple-600 hover:bg-purple-700 border-purple-700" : "border-2"
                  }`}
                  onClick={() => setPaymentMethod("yape")}
                >
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                    <Image src="/placeholder.svg?height=24&width=24" alt="Yape" width={24} height={24} />
                  </div>
                  <span className="font-medium text-sm">Yape</span>
                </Button>

                <Button
                  variant={paymentMethod === "plin" ? "default" : "outline"}
                  className={`h-auto py-4 flex flex-col items-center justify-center ${
                    paymentMethod === "plin" ? "bg-blue-600 hover:bg-blue-700 border-blue-700" : "border-2"
                  }`}
                  onClick={() => setPaymentMethod("plin")}
                >
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                    <Image src="/placeholder.svg?height=24&width=24" alt="Plin" width={24} height={24} />
                  </div>
                  <span className="font-medium text-sm">Plin</span>
                </Button>

                <Button
                  variant={paymentMethod === "card" ? "default" : "outline"}
                  className={`h-auto py-4 flex flex-col items-center justify-center ${
                    paymentMethod === "card" ? "bg-slate-600 hover:bg-slate-700 border-slate-700" : "border-2"
                  }`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mb-2">
                    <CreditCard size={20} className="text-slate-600" />
                  </div>
                  <span className="font-medium text-sm">Tarjeta</span>
                </Button>
              </div>
            </div>

            {paymentMethod === "cash" && (
              <div className="mt-6 bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="flex items-center justify-center mb-2">
                  <span className="text-3xl mr-2">💵</span>
                  <p className="text-center font-medium text-green-800">Pago en efectivo</p>
                </div>
                <p className="text-center text-sm text-green-700">
                  Pagarás <span className="font-bold">S/. {total.toFixed(2)}</span> {getPaymentText().toLowerCase()}
                </p>
                <p className="text-center text-xs text-green-600 mt-2">
                  {deliveryMethod === "pickup"
                    ? "Lleva el dinero exacto o cambio disponible en caja"
                    : "Ten el dinero listo para el repartidor"}
                </p>
              </div>
            )}

            {paymentMethod === "yape" && (
              <div className="mt-6 flex flex-col items-center">
                <div className="bg-purple-100 p-4 rounded-lg mb-3">
                  <Image src="/placeholder.svg?height=150&width=150" alt="Código QR Yape" width={150} height={150} />
                </div>
                <p className="text-center text-sm">Escanea el código QR con tu app de Yape</p>
              </div>
            )}

            {paymentMethod === "plin" && (
              <div className="mt-6 flex flex-col items-center">
                <div className="bg-blue-100 p-4 rounded-lg mb-3">
                  <Image src="/placeholder.svg?height=150&width=150" alt="Código QR Plin" width={150} height={150} />
                </div>
                <p className="text-center text-sm">Escanea el código QR con tu app de Plin</p>
              </div>
            )}

            {paymentMethod === "card" && (
              <div className="mt-6 space-y-4">
                <div>
                  <Label htmlFor="cardNumber">Número de Tarjeta</Label>
                  <input
                    type="text"
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    className="w-full p-2 border rounded mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Fecha de Expiración</Label>
                    <input type="text" id="expiry" placeholder="MM/AA" className="w-full p-2 border rounded mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <input type="text" id="cvv" placeholder="123" className="w-full p-2 border rounded mt-1" />
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Paso 4: Finalizando */}
      {currentStep === 4 && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mx-auto mb-4"></div>
              <h3 className="font-medium text-lg mb-2">Procesando tu pedido...</h3>
              <p className="text-gray-600">Por favor espera mientras confirmamos tu pedido</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Botones de Navegación */}
      {currentStep < 4 && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex justify-between items-center">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="flex items-center"
              >
                <ArrowLeft size={16} className="mr-2" />
                Anterior
              </Button>

              <div className="text-center">
                <p className="text-sm text-gray-500">Paso {currentStep} de 4</p>
              </div>

              {currentStep < 3 ? (
                <Button onClick={handleNext} disabled={!canProceedToNext()} className="flex items-center">
                  Siguiente
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleCheckout}
                  disabled={!canProceedToNext() || isProcessing}
                  className="flex items-center bg-green-600 hover:bg-green-700"
                >
                  {isProcessing ? "Procesando..." : "Finalizar Pedido"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

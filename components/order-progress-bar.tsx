"use client"

import { Check, ShoppingCart, CheckCircle, CreditCard, Sparkles } from "lucide-react"

interface OrderProgressBarProps {
  currentStep: number
}

export default function OrderProgressBar({ currentStep }: OrderProgressBarProps) {
  const steps = [
    {
      id: 1,
      title: "Seleccionar",
      description: "Revisa tu pedido",
      icon: ShoppingCart,
    },
    {
      id: 2,
      title: "Confirmar",
      description: "Verifica los detalles",
      icon: CheckCircle,
    },
    {
      id: 3,
      title: "Pagar",
      description: "Elige método de pago",
      icon: CreditCard,
    },
    {
      id: 4,
      title: "Finalizar",
      description: "Procesando pedido",
      icon: Sparkles,
    },
  ]

  const getStepStatus = (stepId: number) => {
    if (stepId < currentStep) return "completed"
    if (stepId === currentStep) return "active"
    return "pending"
  }

  const getStepClasses = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500 text-white border-green-500"
      case "active":
        return "bg-blue-500 text-white border-blue-500 ring-4 ring-blue-100"
      case "pending":
        return "bg-gray-100 text-gray-400 border-gray-200"
      default:
        return "bg-gray-100 text-gray-400 border-gray-200"
    }
  }

  const getConnectorClasses = (stepId: number) => {
    if (stepId < currentStep) {
      return "bg-green-500"
    }
    return "bg-gray-200"
  }

  return (
    <div className="w-full bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between relative">
          {steps.map((step, index) => {
            const status = getStepStatus(step.id)
            const Icon = step.icon

            return (
              <div key={step.id} className="flex flex-col items-center relative flex-1">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute top-6 left-1/2 w-full h-0.5 -translate-y-1/2 z-0">
                    <div className={`h-full transition-colors duration-300 ${getConnectorClasses(step.id)}`} />
                  </div>
                )}

                {/* Step Circle */}
                <div
                  className={`
                    relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center
                    transition-all duration-300 ${getStepClasses(status)}
                  `}
                >
                  {status === "completed" ? <Check size={20} className="text-white" /> : <Icon size={20} />}
                </div>

                {/* Step Info */}
                <div className="mt-2 text-center">
                  <p
                    className={`text-sm font-medium transition-colors duration-300 ${
                      status === "active"
                        ? "text-blue-600"
                        : status === "completed"
                          ? "text-green-600"
                          : "text-gray-400"
                    }`}
                  >
                    {step.title}
                  </p>
                  <p
                    className={`text-xs mt-1 transition-colors duration-300 ${
                      status === "active"
                        ? "text-blue-500"
                        : status === "completed"
                          ? "text-green-500"
                          : "text-gray-400"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Progress Percentage */}
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-1">
            <div
              className="bg-blue-500 h-1 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            />
          </div>
        </div>

        {/* Current Step Indicator */}
        <div className="mt-2 text-center">
          <p className="text-xs text-gray-500">
            Paso {currentStep} de {steps.length}
          </p>
        </div>
      </div>
    </div>
  )
}

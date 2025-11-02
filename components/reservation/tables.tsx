"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"

export default function ReservationTables() {
  const [selectedTable, setSelectedTable] = useState(null)

  // Mock table data
  const tables = [
    { id: 1, name: "Mesa 1", capacity: 2, available: true, position: { top: "10%", left: "20%" } },
    { id: 2, name: "Mesa 2", capacity: 4, available: true, position: { top: "10%", left: "60%" } },
    { id: 3, name: "Mesa 3", capacity: 2, available: false, position: { top: "30%", left: "20%" } },
    { id: 4, name: "Mesa 4", capacity: 6, available: true, position: { top: "30%", left: "60%" } },
    { id: 5, name: "Mesa 5", capacity: 4, available: true, position: { top: "50%", left: "20%" } },
    { id: 6, name: "Mesa 6", capacity: 8, available: true, position: { top: "50%", left: "60%" } },
    { id: 7, name: "Mesa 7", capacity: 2, available: true, position: { top: "70%", left: "20%" } },
    { id: 8, name: "Mesa 8", capacity: 4, available: false, position: { top: "70%", left: "60%" } },
  ]

  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="font-medium text-lg mb-4">Selecciona una mesa</h3>

        <div className="relative h-80 border border-gray-200 rounded-lg mb-4 bg-gray-50">
          {/* Restaurant layout visualization */}
          <div className="absolute top-2 left-2 right-2 h-10 bg-gray-200 rounded flex items-center justify-center text-sm text-gray-600">
            Entrada
          </div>

          {tables.map((table) => (
            <div
              key={table.id}
              className={`absolute w-16 h-16 rounded-full flex items-center justify-center cursor-pointer transition-all ${
                !table.available
                  ? "bg-gray-300 text-gray-500"
                  : selectedTable === table.id
                    ? "bg-blue-600 text-white ring-4 ring-blue-200"
                    : "bg-blue-100 text-blue-800 hover:bg-blue-200"
              }`}
              style={{
                top: table.position.top,
                left: table.position.left,
              }}
              onClick={() => table.available && setSelectedTable(table.id)}
            >
              <div className="text-center">
                <div className="font-medium">{table.name}</div>
                <div className="text-xs">{table.capacity} pers.</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between text-sm">
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-blue-100 mr-2"></div>
            <span>Disponible</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-blue-600 mr-2"></div>
            <span>Seleccionada</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 rounded-full bg-gray-300 mr-2"></div>
            <span>No disponible</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

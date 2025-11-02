"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, Search, ShoppingCart } from "lucide-react"
import Link from "next/link"
import MenuCategory from "@/components/menu/category"
import CartSummary from "@/components/menu/cart-summary"
import { useAuth } from "@/hooks/use-auth"
import { redirect } from "next/navigation"

// Menú actualizado con imágenes reales de restobar
const menuData = {
  categories: ["Hamburguesas", "Alitas", "Platos a la Carta", "Cócteles", "Postres"],
  items: [
    // Hamburguesas
    {
      id: 1,
      name: "Kraken Burger",
      description: "Hamburguesa de carne angus, queso cheddar, tocino, lechuga, tomate y salsa especial",
      price: 32,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
      category: "Hamburguesas",
      popular: true,
    },
    {
      id: 2,
      name: "BBQ Bacon Burger",
      description: "Carne a la parrilla, tocino crujiente, cebolla caramelizada y salsa BBQ",
      price: 28,
      image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=400&h=300&fit=crop",
      category: "Hamburguesas",
    },
    {
      id: 3,
      name: "Chicken Deluxe",
      description: "Pechuga de pollo empanizada, palta, tomate, lechuga y mayonesa de ajo",
      price: 26,
      image: "https://images.unsplash.com/photo-1606755962773-d324e9a13086?w=400&h=300&fit=crop",
      category: "Hamburguesas",
    },
    {
      id: 4,
      name: "Veggie Burger",
      description: "Hamburguesa de quinoa y vegetales, queso vegano, palta y vegetales frescos",
      price: 24,
      image: "https://images.unsplash.com/photo-1525059696034-4967a729002e?w=400&h=300&fit=crop",
      category: "Hamburguesas",
    },

    // Alitas
    {
      id: 5,
      name: "Alitas BBQ",
      description: "12 alitas bañadas en salsa BBQ casera, acompañadas de papas fritas",
      price: 35,
      image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400&h=300&fit=crop",
      category: "Alitas",
      popular: true,
    },
    {
      id: 6,
      name: "Alitas Picantes",
      description: "12 alitas con salsa buffalo picante, apio y salsa ranch",
      price: 35,
      image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop",
      category: "Alitas",
    },
    {
      id: 7,
      name: "Alitas Honey Mustard",
      description: "12 alitas glaseadas con miel y mostaza, servidas con vegetales",
      price: 35,
      image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop",
      category: "Alitas",
    },
    {
      id: 8,
      name: "Alitas Teriyaki",
      description: "12 alitas con glaseado teriyaki, sésamo y cebollín",
      price: 38,
      image: "https://images.unsplash.com/photo-1594221708779-94832f4320d1?w=400&h=300&fit=crop",
      category: "Alitas",
    },

    // Platos a la Carta
    {
      id: 9,
      name: "Lomo Saltado",
      description: "Clásico lomo saltado con papas fritas, arroz y ensalada criolla",
      price: 42,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
      category: "Platos a la Carta",
      popular: true,
    },
    {
      id: 10,
      name: "Pasta Alfredo con Pollo",
      description: "Fettuccine en salsa alfredo cremosa con pechuga de pollo grillada",
      price: 38,
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop",
      category: "Platos a la Carta",
    },
    {
      id: 11,
      name: "Pasta Bolognesa",
      description: "Spaghetti con salsa bolognesa casera, queso parmesano y albahaca",
      price: 35,
      image: "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=400&h=300&fit=crop",
      category: "Platos a la Carta",
    },
    {
      id: 12,
      name: "Arroz Chaufa de Pollo",
      description: "Arroz frito al wok con pollo, huevo, cebollín y salsa de soya",
      price: 32,
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop",
      category: "Platos a la Carta",
    },
    {
      id: 13,
      name: "Ceviche Mixto",
      description: "Pescado y mariscos frescos marinados en leche de tigre, camote y cancha",
      price: 45,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
      category: "Platos a la Carta",
      popular: true,
    },
    {
      id: 14,
      name: "Parrilla Mixta",
      description: "Anticucho, chorizo, mollejitas y papa rellena con salsas criollas",
      price: 48,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop",
      category: "Platos a la Carta",
    },

    // Cócteles
    {
      id: 15,
      name: "Pisco Sour",
      description: "El clásico peruano con pisco, limón, jarabe, clara de huevo y amargo",
      price: 18,
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop",
      category: "Cócteles",
      popular: true,
    },
    {
      id: 16,
      name: "Mojito Clásico",
      description: "Ron blanco, menta fresca, limón, azúcar y agua con gas",
      price: 16,
      image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop",
      category: "Cócteles",
    },
    {
      id: 17,
      name: "Margarita",
      description: "Tequila, triple sec, jugo de limón y sal en el borde",
      price: 17,
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop",
      category: "Cócteles",
    },
    {
      id: 18,
      name: "Cosmopolitan",
      description: "Vodka, triple sec, jugo de arándano y limón",
      price: 19,
      image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&h=300&fit=crop",
      category: "Cócteles",
    },
    {
      id: 19,
      name: "Chilcano de Pisco",
      description: "Pisco, ginger ale, limón y hielo con rodaja de limón",
      price: 15,
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&h=300&fit=crop",
      category: "Cócteles",
    },
    {
      id: 20,
      name: "Sangría de la Casa",
      description: "Vino tinto, frutas frescas, brandy y especias",
      price: 22,
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&h=300&fit=crop",
      category: "Cócteles",
    },

    // Postres
    {
      id: 21,
      name: "Tres Leches",
      description: "Bizcocho empapado en tres leches con canela y fresas",
      price: 14,
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop",
      category: "Postres",
    },
    {
      id: 22,
      name: "Brownie con Helado",
      description: "Brownie de chocolate caliente con helado de vainilla y salsa de chocolate",
      price: 16,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop",
      category: "Postres",
    },
    {
      id: 23,
      name: "Cheesecake de Maracuyá",
      description: "Cheesecake cremoso con coulis de maracuyá y galleta de vainilla",
      price: 15,
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop",
      category: "Postres",
    },
  ],
}

export default function MenuPage() {
  const { isAuthenticated } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [activeCategory, setActiveCategory] = useState("Hamburguesas")

  useEffect(() => {
    if (!isAuthenticated) {
      redirect("/login")
    }
  }, [isAuthenticated])

  if (!isAuthenticated) {
    return null
  }

  const filteredItems = menuData.items.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getItemsByCategory = (category: string) => {
    return filteredItems.filter((item) => item.category === category)
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <ChevronLeft size={24} className="mr-2" />
            <span className="text-lg font-medium">Menú</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <ShoppingCart size={20} />
            </Button>
          </div>
        </div>
      </header>

      {/* Search */}
      <div className="container mx-auto px-4 py-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Buscar platos, bebidas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Menu Content */}
      <main className="flex-grow container mx-auto px-4 pb-6">
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="grid grid-cols-5 mb-6 h-auto">
            {menuData.categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="text-xs py-2 px-1 data-[state=active]:bg-orange-500 data-[state=active]:text-white"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuData.categories.map((category) => (
            <TabsContent key={category} value={category}>
              <MenuCategory title={category} items={getItemsByCategory(category)} />
            </TabsContent>
          ))}
        </Tabs>
      </main>

      {/* Cart Summary */}
      <CartSummary />
    </div>
  )
}

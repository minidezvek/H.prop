"use client"

export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  memberSince: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
}

const AUTH_STORAGE_KEY = "kraken_auth"
const USERS_STORAGE_KEY = "kraken_users"

// Usuarios de ejemplo
const DEMO_USERS = [
  {
    id: "1",
    name: "Carlos Mendoza",
    email: "carlos@email.com",
    phone: "+51 987 654 321",
    password: "123456",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    memberSince: "2024-01-15",
  },
  {
    id: "2",
    name: "María García",
    email: "maria@email.com",
    phone: "+51 987 654 322",
    password: "123456",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    memberSince: "2024-02-20",
  },
]

export function initializeUsers(): void {
  try {
    const existingUsers = localStorage.getItem(USERS_STORAGE_KEY)
    if (!existingUsers) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEMO_USERS))
    }
  } catch (error) {
    console.error("Error initializing users:", error)
  }
}

export function login(credentials: LoginCredentials): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]")
        const user = users.find((u: any) => u.email === credentials.email && u.password === credentials.password)

        if (user) {
          const { password, ...userWithoutPassword } = user
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userWithoutPassword))
          resolve(userWithoutPassword)
        } else {
          reject(new Error("Credenciales inválidas"))
        }
      } catch (error) {
        reject(new Error("Error al iniciar sesión"))
      }
    }, 1000)
  })
}

export function register(userData: RegisterData): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]")

        // Verificar si el email ya existe
        if (users.some((u: any) => u.email === userData.email)) {
          reject(new Error("El email ya está registrado"))
          return
        }

        const newUser = {
          id: Date.now().toString(),
          ...userData,
          avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face`,
          memberSince: new Date().toISOString().split("T")[0],
        }

        users.push(newUser)
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))

        const { password, ...userWithoutPassword } = newUser
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userWithoutPassword))
        resolve(userWithoutPassword)
      } catch (error) {
        reject(new Error("Error al registrar usuario"))
      }
    }, 1000)
  })
}

export function logout(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY)
}

export function getCurrentUser(): User | null {
  try {
    const userData = localStorage.getItem(AUTH_STORAGE_KEY)
    return userData ? JSON.parse(userData) : null
  } catch (error) {
    console.error("Error getting current user:", error)
    return null
  }
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null
}

export function updateUserProfile(updates: Partial<User>): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const currentUser = getCurrentUser()
        if (!currentUser) {
          reject(new Error("Usuario no autenticado"))
          return
        }

        const updatedUser = { ...currentUser, ...updates }
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser))

        // También actualizar en la lista de usuarios
        const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]")
        const userIndex = users.findIndex((u: any) => u.id === currentUser.id)
        if (userIndex !== -1) {
          users[userIndex] = { ...users[userIndex], ...updates }
          localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
        }

        resolve(updatedUser)
      } catch (error) {
        reject(new Error("Error al actualizar perfil"))
      }
    }, 500)
  })
}

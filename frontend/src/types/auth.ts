export type Role = {
  id: number
  name: string
}

export type User = {
  id: number
  name: string
  email: string
  phone?: string | null
  roles?: Role[]
}

export type AuthResponse = {
  user: User
  token: string
}

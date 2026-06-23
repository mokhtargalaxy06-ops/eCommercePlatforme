import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { api } from '../lib/api'
import type { AuthResponse, User } from '../types/auth'

type LoginPayload = {
  email: string
  password: string
}

type RegisterPayload = {
  name: string
  email: string
  phone?: string
  password: string
  password_confirmation: string
}

type AuthState = {
  user: User | null
  token: string | null
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: localStorage.getItem('auth_token'),
      login: async (payload) => {
        const { data } = await api.post<AuthResponse>('/auth/login', {
          ...payload,
          device_name: 'web',
        })

        localStorage.setItem('auth_token', data.token)
        set({ user: data.user, token: data.token })
      },
      register: async (payload) => {
        const { data } = await api.post<AuthResponse>('/auth/register', {
          ...payload,
          device_name: 'web',
        })

        localStorage.setItem('auth_token', data.token)
        set({ user: data.user, token: data.token })
      },
      logout: async () => {
        if (get().token) {
          await api.post('/auth/logout').catch(() => undefined)
        }

        localStorage.removeItem('auth_token')
        set({ user: null, token: null })
      },
    }),
    {
      name: 'commerce_auth',
      partialize: (state) => ({ user: state.user, token: state.token }),
    },
  ),
)

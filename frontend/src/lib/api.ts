import axios from 'axios'
import type { ApiCollection, Product } from '../types/api'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000/api',
  headers: {
    Accept: 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  let cartSession = localStorage.getItem('cart_session')

  if (!cartSession) {
    cartSession = crypto.randomUUID()
    localStorage.setItem('cart_session', cartSession)
  }

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  if (cartSession) {
    config.headers['X-Cart-Session'] = cartSession
  }

  return config
})

export async function fetchProducts(params: Record<string, string>) {
  const { data } = await api.get<ApiCollection<Product>>('/products', { params })
  return data
}

export async function fetchProduct(slug: string) {
  const { data } = await api.get<{ data: Product }>(`/products/${slug}`)
  return data.data
}

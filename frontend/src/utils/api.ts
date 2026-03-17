import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios'
import { getAuthToken, getRefreshToken, setAuthTokens } from '@/utils/auth'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/api'

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add request interceptor to inject token
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAuthToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Add response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = getRefreshToken()
        if (!refreshToken) {
          throw new Error('No refresh token available')
        }

        // Call refresh token endpoint
        const response = await axios.post(`${API_URL}/v1/auth/refresh`, {
          refresh_token: refreshToken,
        })

        const payload = response.data?.data || {}
        const token = payload?.tokens?.access_token
        const refresh_token = payload?.tokens?.refresh_token
        const user = payload?.user

        if (!token || !refresh_token) {
          throw new Error('Refresh token response tidak valid')
        }

        setAuthTokens(token, refresh_token, user)

        originalRequest.headers.Authorization = `Bearer ${token}`
        return api(originalRequest)
      } catch (refreshError) {
        // Clear auth and redirect to login
        localStorage.removeItem('anggota-app:auth')
        localStorage.removeItem('anggota-app:token')
        localStorage.removeItem('anggota-app:refresh-token')
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default api

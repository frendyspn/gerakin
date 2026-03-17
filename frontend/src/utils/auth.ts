import { jwtDecode } from 'jwt-decode'

const AUTH_STORAGE_KEY = 'anggota-app:auth'
const TOKEN_STORAGE_KEY = 'anggota-app:token'
const REFRESH_TOKEN_STORAGE_KEY = 'anggota-app:refresh-token'

interface AuthPayload {
  sub: number
  role: string
  jti: string
  iat: number
  exp: number
}

interface AuthUserProfile {
  id: number
  name: string
  email: string
  role: string
  kwarda_id?: number
  kwarda_name?: string | null
  verified_email?: boolean
  status?: number
}

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY)
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY)
}

export function setAuthTokens(token: string, refreshToken: string, user?: AuthUserProfile): void {
  localStorage.setItem(TOKEN_STORAGE_KEY, token)
  localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, refreshToken)
  if (user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
  }
}

export function clearAuthTokens(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY)
  localStorage.removeItem(TOKEN_STORAGE_KEY)
  localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY)
}

export function getAuthUser(): AuthUserProfile | null {
  const token = getAuthToken()
  if (!token) return null

  try {
    const decoded = jwtDecode<AuthPayload>(token)
    // Check if token is expired
    if (decoded.exp * 1000 < Date.now()) {
      return null
    }

    const rawUser = localStorage.getItem(AUTH_STORAGE_KEY)
    if (rawUser) {
      const profile = JSON.parse(rawUser) as AuthUserProfile
      return {
        ...profile,
        role: profile.role || decoded.role,
      }
    }

    return {
      id: decoded.sub,
      name: '',
      email: '',
      role: decoded.role,
    }
  } catch (error) {
    console.error('Invalid token:', error)
    return null
  }
}

export function getUserRole(): string | null {
  const user = getAuthUser()
  return user?.role || null
}

export function hasRole(requiredRoles: string[]): boolean {
  const userRole = getUserRole()
  return userRole ? requiredRoles.includes(userRole) : false
}

export function isAuthenticated(): boolean {
  return getAuthUser() !== null
}

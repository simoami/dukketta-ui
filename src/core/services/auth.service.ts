import { User } from '../types'
import { ApiService } from './api.service'

const apiService = new ApiService()

export async function loginWithEmailPassword(email: string, password: string) {
  return apiService.post('/auth/login', { email, password })
}

export async function loginWith2FA(code: string, token: string) {
  return apiService.post('/auth/2fa', { code, token })
}

export async function logout() {
  await apiService.get('/auth/logout')
  return true
}

export function setLogoutCb(logoutUrl: Function) {
  apiService.setLogoutCb(logoutUrl)
}

export async function register(user: object) {
  const res = await apiService.post<Partial<User>, { success: true; message?: string }>(
    '/auth/register',
    user,
  )
  if (res.status === 422) {
    throw new Error('Email already exists')
  }
  return res
}

export async function recoverPassword(email: string) {
  return apiService.post<{ email: string }, { success: true; message?: string }>(
    '/auth/reset-password/request',
    { email },
  )
}

export async function resetPassword(password: string, token: string) {
  return apiService.post<{ password: string; token: string }, { success: true; message?: string }>(
    '/auth/reset-password/recover',
    {
      password,
      token,
    },
  )
}

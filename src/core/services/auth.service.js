import ApiService from './api.service'

export async function loginWithEmailPassword(email, password) {
  return ApiService.post('/auth/login', { email, password })
}

export async function loginWith2FA(code, token) {
  return ApiService.post('/auth/2fa', { code, token })
}

export async function logout() {
  await ApiService.get('/auth/logout')
  return true
}

export async function register(user) {
  const res = await ApiService.post('/auth/register', user)
  if (res.status === 422) {
    throw new Error('Email already exists')
  }
  return res.data
}

export async function resendVerification(userId) {
  const res = await ApiService.post('/auth/verification-email', { userId })
  if (res.status === 404) {
    throw new Error('User account not found')
  }
  return res.data
}

export function recoverPassword(email) {
  return ApiService.post('/auth/reset-password/request', { email })
}

export function resetPassword(password, token) {
  return ApiService.post('/auth/reset-password/recover', {
    password,
    token,
  })
}

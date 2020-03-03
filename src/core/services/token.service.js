import ApiService from './api.service'

export function verify(body) {
  return ApiService.post('/auth/verify-token', body)
}

export function verifyEmail(body) {
  return ApiService.post('/auth/verify-email', body)
}

export function acceptInvite(body) {
  return ApiService.post('/auth/accept-invite', body)
}

export function approveLocation(body) {
  return ApiService.post('/auth/approve-location', body)
}

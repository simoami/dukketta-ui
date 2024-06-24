import { ApiService } from './api.service'

const apiService = new ApiService()

export function verify(body: object) {
  return apiService.post('/auth/verify-token', body)
}

export function verifyEmail(body: object) {
  return apiService.post('/auth/verify-email', body)
}

export function acceptInvite(body: object) {
  return apiService.post('/auth/accept-invite', body)
}

export function approveLocation(body: object) {
  return apiService.post('/auth/approve-location', body)
}

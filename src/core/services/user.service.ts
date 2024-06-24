import { AxiosRequestConfig } from 'axios'
import { ApiService } from './api.service'

const apiService = new ApiService()

export function getById(id: string, config?: AxiosRequestConfig) {
  return apiService.get(`/users/${id}`, config)
}

export function updateById(id: string, user: object) {
  return apiService.put(`/users/${id}`, user)
}

export function changePassword(id: string, oldPassword: string, newPassword: string) {
  return apiService.put(`/users/${id}/password`, {
    oldPassword,
    newPassword,
  })
}

// export function verifyEmail() {
//   return apiService.post('/users/verify')
// }

export function list(params: string, config?: any) {
  return apiService.get('/users', { ...config, params })
}

export function getEmails(id: string, config?: any) {
  return apiService.get(`/users/${id}/emails`, config)
}
export function getEmail(id: string, emailId: string, config?: any) {
  return apiService.get(`/users/${id}/emails/${emailId}`, config)
}
export function resendEmailVerification(id: string, emailId: string) {
  return apiService.post(`/users/${id}/emails/${emailId}/resend`)
}
export function addEmail(id: string, email: object) {
  return apiService.post<{ email: object }, { email: object }>(`/users/${id}/emails`, { email })
}
export function deleteEmail(id: string, emailId: string) {
  return apiService.delete(`/users/${id}/emails/${emailId}`)
}

export function enable2FA() {
  return apiService.get('/users/me/2fa/enable')
}

export function verify2FA(code: string) {
  return apiService.post('/users/me/2fa/verify', { code })
}

export function disable2FA() {
  return apiService.delete('/users/me/2fa')
}

export function getBackupCodes(config?: any) {
  return apiService.get('/users/me/backup-codes', config)
}

export function regenerateBackupCodes() {
  return apiService.get('/users/me/backup-codes/regenerate')
}

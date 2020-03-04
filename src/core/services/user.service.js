import ApiService from './api.service'

export function getById(id) {
  return ApiService.getCached(`/users/${id}`)
}

export function updateById(id, user) {
  return ApiService.put(`/users/${id}`, user)
}

export function changePassword(id, oldPassword, newPassword) {
  return ApiService.put(`/users/${id}/password`, {
    oldPassword,
    newPassword,
  })
}

// export function verifyEmail() {
//   return ApiService.post('/users/verify')
// }

export function list(params) {
  return ApiService.getCached('/users', { params })
}

export function getEmails(id) {
  return ApiService.get(`/users/${id}/emails`)
}
export function getEmail(id, emailId) {
  return ApiService.get(`/users/${id}/emails/${emailId}`)
}
export function resendEmailVerification(id, emailId) {
  return ApiService.post(`/users/${id}/emails/${emailId}/resend`)
}
export function addEmail(id, email) {
  return ApiService.post(`/users/${id}/emails`, { email })
}
export function deleteEmail(id, emailId) {
  return ApiService.delete(`/users/${id}/emails/${emailId}`)
}

export function enable2FA() {
  return ApiService.get('/users/me/2fa/enable')
}

export function verify2FA(code) {
  return ApiService.post('/users/me/2fa/verify', { code })
}

export function disable2FA() {
  return ApiService.delete('/users/me/2fa')
}

export function getBackupCodes() {
  return ApiService.get('/users/me/backup-codes')
}

export function regenerateBackupCodes() {
  return ApiService.get('/users/me/backup-codes/regenerate')
}

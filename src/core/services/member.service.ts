import { ApiService } from './api.service'

const apiService = new ApiService()

export function list(params: object) {
  return apiService.get('/memberships', { params })
}

export function create(body: object) {
  return apiService.post('/memberships', body)
}

export function update(id: string, body: object) {
  return apiService.put(`/memberships/${id}`, body)
}

export function destroy(id: string) {
  return apiService.delete(`/memberships/${id}`)
}

export function reactivate(id: string) {
  return apiService.put(`/memberships/${id}/reactivate`)
}

export function deactivate(id: string) {
  return apiService.put(`/memberships/${id}/deactivate`)
}

export function invite(body: object, clientId: string) {
  return apiService.post(
    '/memberships/invite',
    body,
    clientId
      ? {
          headers: {
            'x-tenant-id': clientId,
          },
        }
      : undefined,
  )
}

export function reinvite(id: string) {
  return apiService.put(`/memberships/${id}/reinvite`)
}

export function transferOwnership(id: string, targetId: string, password: string) {
  return apiService.put(`/memberships/${id}/transfer`, {
    targetId,
    password,
  })
}

export function joinMembership(id: string) {
  return apiService.put(`/memberships/${id}/join`)
}

export function getMembershipRoles() {
  return apiService.get('/roles?scope=user')
}

import ApiService from './api.service'

export function list(params) {
  return ApiService.getCached('/memberships', { params })
}

export function create(body) {
  return ApiService.post('/memberships', body)
}

export function update(id, body) {
  return ApiService.put(`/memberships/${id}`, body)
}

export function destroy(id) {
  return ApiService.delete(`/memberships/${id}`)
}

export function reactivate(id) {
  return ApiService.put(`/memberships/${id}/reactivate`)
}

export function deactivate(id) {
  return ApiService.put(`/memberships/${id}/deactivate`)
}

export function invite(body, clientId) {
  return ApiService.post('/memberships/invite', body,
    clientId
      ? {
        headers: {
          'x-tenant-id': clientId,
        },
      }
      : null)
}

export function reinvite(id) {
  return ApiService.put(`/memberships/${id}/reinvite`)
}

export function transferOwnership(id, targetId, password) {
  return ApiService.put(`/memberships/${id}/transfer`, {
    targetId,
    password,
  })
}

export function joinMembership(id) {
  return ApiService.put(`/memberships/${id}/join`)
}

export function getMembershipRoles() {
  return ApiService.get('/roles?scope=user')
}

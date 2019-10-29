import ApiService from './api.service'

export function list (params) {
  return ApiService.getCached('/projects', { params: { include: 'entities', ...params } })
}

export function get (id, options = {}) {
  // TODO use options.force
  return ApiService.getCached(
    `/projects/${id}?include=entities`,
    options
  )
}

export function create (body) {
  return ApiService.post('/projects?include=entities', body)
}

export function update (id, body) {
  return ApiService.put(`/projects/${id}?include=entities`, body)
}

export function destroy (id) {
  return ApiService.delete(`/projects/${id}`)
}

export function updateVisibility (data) {
  const { id, visible } = data
  return ApiService.put(`/projects/${id}/visibility`, {
    visible,
  })
}

export function addMembers (id, members) {
  return ApiService.post(`/projects/${id}/members`, { members })
}

export function removeMember (id, memberId) {
  return ApiService.delete(`/projects/${id}/members/${memberId}`)
}

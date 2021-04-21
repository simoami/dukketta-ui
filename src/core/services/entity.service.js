import ApiService from './api.service'

export function list(parentId, params) {
  return ApiService.getCached(`/projects/${parentId}/entities`, { params })
}

export function get(id) {
  return ApiService.getCached(`/entities/${id}?include=project`)
}

export function create(body) {
  return ApiService.post('/entities', body)
}

export function update(id, body) {
  return ApiService.put(`/entities/${id}`, body)
}

export function destroy(id) {
  return ApiService.delete(`/entities/${id}`)
}

export function rearrange(id, position) {
  return ApiService.put(`/entities/${id}/rearrange?position=${position}`)
}

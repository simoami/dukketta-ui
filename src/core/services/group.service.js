import ApiService from './api.service'

export function list(parentId, params) {
  return ApiService.getCached(
    `/entities/${parentId}/groups`, { params: { include: 'flows', ...params } },
  )
}

export function get(id) {
  return ApiService.getCached(`/groups/${id}`)
}

export function create(body) {
  return ApiService.post('/groups', body)
}

export function update(id, body) {
  return ApiService.put(`/groups/${id}`, body)
}

export function destroy(id) {
  return ApiService.delete(`/groups/${id}`)
}

export function rearrange(id, entityId, position) {
  return ApiService.put(`/groups/${id}/rearrange?position=${position}&entityId=${entityId}`)
}

import { ApiService } from './api.service'

const apiService = new ApiService()

export function list(parentId: string, params: object) {
  return apiService.get(`/entities/${parentId}/groups`, { params: { include: 'flows', ...params } })
}

export function get(id: string) {
  return apiService.get(`/groups/${id}`)
}

export function create(body: object) {
  return apiService.post('/groups', body)
}

export function update(id: string, body: object) {
  return apiService.put(`/groups/${id}`, body)
}

export function destroy(id: string) {
  return apiService.delete(`/groups/${id}`)
}

export function rearrange(id: string, entityId: string, position: number) {
  return apiService.put(`/groups/${id}/rearrange?position=${position}&entityId=${entityId}`)
}

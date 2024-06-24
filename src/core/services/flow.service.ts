import { ApiService } from './api.service'

const apiService = new ApiService()

export function list(parentId: string, params: string) {
  return apiService.get(`/groups/${parentId}/flows`, { params })
}

export function get(id: string) {
  return apiService.get(`/flows/${id}?include=group.entity.project`)
}

export function create(body: object) {
  return apiService.post('/flows', body)
}

export function update(id: string, body: object) {
  return apiService.put(`/flows/${id}?include=group.entity.project`, body)
}

export function destroy(id: string) {
  return apiService.delete(`/flows/${id}`)
}

export function rearrange(id: string, groupId: string, position: number) {
  return apiService.put(`/flows/${id}/rearrange?position=${position}&groupId=${groupId}`)
}

export function duplicate(id: string, body: object) {
  return apiService.post(`/flows/${id}/duplicate`, body)
}

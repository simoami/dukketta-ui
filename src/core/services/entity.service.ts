import { ApiService } from './api.service'

const apiService = new ApiService()

export function list(parentId: string, params: object) {
  return apiService.get(`/projects/${parentId}/entities`, { params })
}

export function get(id: string) {
  return apiService.get(`/entities/${id}?include=project`)
}

export function create(body: object) {
  return apiService.post('/entities', body)
}

export function update(id: string, body: object) {
  return apiService.put(`/entities/${id}`, body)
}

export function destroy(id: string) {
  return apiService.delete(`/entities/${id}`)
}

export function rearrange(id: string, position: number) {
  return apiService.put(`/entities/${id}/rearrange?position=${position}`)
}

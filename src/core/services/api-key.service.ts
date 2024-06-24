import { ApiService } from './api.service'

const apiService = new ApiService()

export function list() {
  return apiService.get('/api-keys')
}
export function get(id: string) {
  return apiService.get(`/api-keys/${id}`)
}
export function create(body: object) {
  return apiService.post('/api-keys', body)
}
export function update(id: string, body: object) {
  return apiService.put(`/api-keys/${id}`, body)
}
export function destroy(id: string) {
  return apiService.delete(`/api-keys/${id}`)
}

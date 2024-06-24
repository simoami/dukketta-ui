import { ApiService } from './api.service'

const apiService = new ApiService()

export function list() {
  return apiService.get('/organizations')
}
export function get(id: string) {
  return apiService.get(`/organizations/${id}`)
}
export function create(body: object) {
  return apiService.post('/organizations', body)
}
export function update(id: string, body: object) {
  return apiService.put(`/organizations/${id}`, body)
}
export function destroy(id: string) {
  return apiService.delete(`/organizations/${id}`)
}

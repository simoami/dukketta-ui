import ApiService from './api.service'

export function list() {
  return ApiService.getCached('/api-keys')
}
export function get(id) {
  return ApiService.getCached(`/api-keys/${id}`)
}
export function create(body) {
  return ApiService.post('/api-keys', body)
}
export function update(id, body) {
  return ApiService.put(`/api-keys/${id}`, body)
}
export function destroy(id) {
  return ApiService.delete(`/api-keys/${id}`)
}

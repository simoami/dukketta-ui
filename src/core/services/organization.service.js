import ApiService from './api.service'

export function list() {
  return ApiService.getCached('/organizations')
}
export function get(id) {
  return ApiService.getCached(`/organizations/${id}`)
}
export function create(body) {
  return ApiService.post('/organizations', body)
}
export function update(id, body) {
  return ApiService.put(`/organizations/${id}`, body)
}
export function destroy(id) {
  return ApiService.delete(`/organizations/${id}`)
}

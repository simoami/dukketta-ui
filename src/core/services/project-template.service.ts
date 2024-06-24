import { ApiService } from './api.service'

const apiService = new ApiService()

export function list() {
  return apiService.get('/project-templates')
}

export function get(id: string) {
  return apiService.get(`/project-templates/${id}`)
}

export function create(body: object) {
  return apiService.post('/project-templates', body)
}

export function update(id: string, body: object) {
  return apiService.put(`/project-templates/${id}`, body)
}

export function destroy(id: string) {
  return apiService.delete(`/project-templates/${id}`)
}

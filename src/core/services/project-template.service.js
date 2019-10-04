import ApiService from './api.service'

export function list () {
  return ApiService.getCached('/project-templates')
}

export function get (id) {
  return ApiService.getCached(`/project-templates/${id}`)
}

export function create (body) {
  return ApiService.post('/project-templates', body)
}

export function update (id, body) {
  return ApiService.put(`/project-templates/${id}`, body)
}

export function destroy (id) {
  return ApiService.delete(`/project-templates/${id}`)
}

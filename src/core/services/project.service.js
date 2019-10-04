import ApiService from './api.service'

export function list () {
  return ApiService.getCached('/projects?include=entities')
}

export function get (id, options = {}) {
  // TODO use options.force
  return ApiService.getCached(
    `/projects/${id}?include=entities`,
    options
  )
}

export function create (body) {
  return ApiService.post('/projects?include=entities', body)
}

export function update (id, body) {
  return ApiService.put(`/projects/${id}?include=entities`, body)
}

export function destroy (id) {
  return ApiService.delete(`/projects/${id}`)
}

export function updateVisibility (data) {
  const { id, visible } = data
  return ApiService.put(`/projects/${id}/visibility`, {
    visible,
  })
}

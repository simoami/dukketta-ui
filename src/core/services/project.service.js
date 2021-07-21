import ApiService from './api.service'

export function list(params) {
  return ApiService.getCached('/projects', { params: { include: 'entities.groups.flows', ...params } })
}

export function get(id, options = {}) {
  // TODO use options.force
  return ApiService.getCached(
    `/projects/${id}`,
    options,
  )
}

export function getByFlowId(flowId, options = {}) {
  // TODO use options.force
  return ApiService.getCached(
    `/projects/by-flow/${flowId}`,
    options,
  )
}

export function create(body) {
  return ApiService.post('/projects?include=entities&options=groups,flows,data', body)
}

export function update(id, body) {
  return ApiService.put(`/projects/${id}?include=entities`, body)
}

export function destroy(id) {
  return ApiService.delete(`/projects/${id}`)
}

export function updateVisibility(data) {
  const { id, visibility } = data
  return ApiService.put(`/projects/${id}/visibility`, {
    visibility,
  })
}

export function transferProject(id, membershipId) {
  return ApiService.put(`/projects/${id}/transfer/${membershipId}`)
}

export function addMembers(id, membershipIds) {
  return ApiService.post(`/projects/${id}/memberships`, { membershipIds })
}

export function removeMember(id, membershipId) {
  return ApiService.delete(`/projects/${id}/memberships/${membershipId}`)
}

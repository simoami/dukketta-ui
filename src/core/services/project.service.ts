import { ApiService } from './api.service'

const apiService = new ApiService()

export function list(params: object) {
  return apiService.get('/projects', { params: { include: 'entities.groups.flows', ...params } })
}

export function get(id: string, options = {}) {
  // TODO use options.force
  return apiService.get(`/projects/${id}`, options)
}

export function getByFlowId(flowId: string, options = {}) {
  return apiService.get(`/projects/by-flow/${flowId}`, options)
}

export function create(body: object) {
  return apiService.post('/projects?include=entities&options=groups,flows,data', body)
}

export function update(id: string, body: object) {
  return apiService.put(`/projects/${id}?include=entities`, body)
}

export function destroy(id: string) {
  return apiService.delete(`/projects/${id}`)
}

export function updateVisibility(id: string, visibility: boolean) {
  return apiService.put(`/projects/${id}/visibility`, {
    visibility,
  })
}

export function transferProject(id: string, membershipId: string) {
  return apiService.put(`/projects/${id}/transfer/${membershipId}`)
}

export function addMembers(id: string, membershipIds: string[]) {
  return apiService.post(`/projects/${id}/memberships`, { membershipIds })
}

export function removeMember(id: string, membershipId: string) {
  return apiService.delete(`/projects/${id}/memberships/${membershipId}`)
}

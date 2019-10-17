import ApiService from './api.service'

export function list (parentId, params) {
  return ApiService.getCached(`/groups/${parentId}/flows`, { params })
}

export function get (id) {
  return ApiService.getCached(
    `/flows/${id}?include=group.entity.project`
  )
}

export function create (body) {
  return ApiService.post('/flows', body)
}

export function update (id, body) {
  return ApiService.put(
    `/flows/${id}?include=group.entity.project`,
    body
  )
}

export function destroy (id) {
  return ApiService.delete(`/flows/${id}`)
}

export function rearrange (id, fromIndex, toIndex, toGroupId) {
  return ApiService.put(`/flows/${id}/rearrange`, {
    fromIndex,
    toIndex,
    toGroupId,
  })
}

export function duplicate (id, body) {
  return ApiService.post(`/flows/${id}/duplicate`, body)
}

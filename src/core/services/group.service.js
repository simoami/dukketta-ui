import ApiService from './api.service'

export async function list (parentId) {
  return await ApiService.getCached(
    `/entities/${parentId}/groups?include=flows`
  )
}

export async function get (id) {
  return await ApiService.getCached(`/groups/${id}`)
}

export async function create (body) {
  return await ApiService.post('/groups', body)
}

export async function update (id, body) {
  return await ApiService.put(`/groups/${id}`, body)
}

export async function destroy (id) {
  return await ApiService.delete(`/groups/${id}`)
}

export async function rearrange (id, fromIndex, toIndex) {
  return await ApiService.put(`/groups/${id}/rearrange`, {
    fromIndex,
    toIndex,
  })
}

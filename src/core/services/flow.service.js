import ApiService from './api.service';

export async function list(parentId) {
  return await ApiService.getCached(`/groups/${parentId}/flows`);
}

export async function get(id) {
  return await ApiService.getCached(
    `/flows/${id}?include=group.entity.project`
  );
}

export async function create(body) {
  return await ApiService.post('/flows', body);
}

export async function update(id, body) {
  return await ApiService.put(
    `/flows/${id}?include=group.entity.project`,
    body
  );
}

export async function destroy(id) {
  return await ApiService.delete(`/flows/${id}`);
}

export async function rearrange(id, fromIndex, toIndex, toGroupId) {
  return await ApiService.put(`/flows/${id}/rearrange`, {
    fromIndex,
    toIndex,
    toGroupId
  });
}

export async function duplicate(id, body) {
  return await ApiService.post(`/flows/${id}/duplicate`, body);
}

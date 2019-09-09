import ApiService from './api.service';

export async function list(parentId) {
  return await ApiService.getCached(`/projects/${parentId}/entities`);
}

export async function get(id) {
  return await ApiService.getCached(`/entities/${id}?include=project`);
}

export async function create(body) {
  return await ApiService.post('/entities', body);
}

export async function update(id, body) {
  return await ApiService.put(`/entities/${id}`, body);
}

export async function destroy(id) {
  return await ApiService.delete(`/entities/${id}`);
}

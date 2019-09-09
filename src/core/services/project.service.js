import ApiService from './api.service';

export async function list() {
  return await ApiService.getCached('/projects?include=entities');
}

export async function get(id, options = {}) {
  // TODO use options.force
  return await ApiService.getCached(
    `/projects/${id}?include=entities`,
    options
  );
}

export async function create(body) {
  return await ApiService.post('/projects?include=entities', body);
}

export async function update(id, body) {
  return await ApiService.put(`/projects/${id}?include=entities`, body);
}

export async function destroy(id) {
  return await ApiService.delete(`/projects/${id}`);
}

export async function updateVisibility(data) {
  const { id, visible } = data;
  return await ApiService.put(`/projects/${id}/visibility`, {
    visible
  });
}

import ApiService from './api.service';

export async function list() {
  return await ApiService.getCached('/project-templates');
}

export async function get(id) {
  return await ApiService.getCached(`/project-templates/${id}`);
}

export async function create(body) {
  return await ApiService.post('/project-templates', body);
}

export async function update(id, body) {
  return await ApiService.put(`/project-templates/${id}`, body);
}

export async function destroy(id) {
  return await ApiService.delete(`/project-templates/${id}`);
}

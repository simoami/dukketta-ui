import { authHeader } from 'core/helpers/auth-header';

export const projectService = {
  getAll,
  getById,
  create,
  update,
  deleteById,
  deleteEntityById
};

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

function getAll() {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/users/me/projects`, requestOptions).then(handleResponse);
}

function getById(id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/users/me/projects/${id}`, requestOptions).then(handleResponse);
}

function create(project) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(project)
  };

  return fetch(`${serverUrl}/users/me/projects`, requestOptions).then(handleResponse);
}

function update(project) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(project)
  };

  return fetch(`${serverUrl}/users/me/projects/${project.id}`, requestOptions).then(handleResponse);
}

function deleteById(id) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/users/me/projects/${id}`, requestOptions).then(handleResponse);
}

function deleteEntityById(projectId, id) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/projects/${projectId}/entities/${id}`, requestOptions).then(handleResponse);
}

function handleResponse(response) {
  if (!response.ok) {
    return Promise.reject(response.statusText);
  }
  if (response.status === 204) {
    return Promise.resolve(true);
  }
  return response.json();
}

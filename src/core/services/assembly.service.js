import { authHeader } from 'core/helpers/auth-header';
import { handleResponse } from 'core/helpers/common';

export const assemblyService = {
  getAll,
  getById,
  create,
  updateById,
  deleteById
};

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

function getAll(entityId) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/entities/${entityId}/assemblies`, requestOptions).then(handleResponse);
}

function getById(entityId, id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/entities/${entityId}/assemblies/${id}`, requestOptions).then(handleResponse);
}

function create(entityId, attributes) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(attributes)
  };
  return fetch(`${serverUrl}/entities/${entityId}/assemblies`, requestOptions).then(handleResponse);
}

function updateById(entityId, id, attributes) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(attributes)
  };

  return fetch(`${serverUrl}/entities/${entityId}/assemblies/${id}`, requestOptions).then(handleResponse);
}

function deleteById(entityId, id) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/entities/${entityId}/assemblies/${id}`, requestOptions).then(handleResponse);
}

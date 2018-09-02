import { authHeader } from 'core/helpers/auth-header';
import { cachingFetch } from 'core/helpers/cached-fetch';
import { handleResponse } from 'core/helpers/common';

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

export function getAll(entityId) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return cachingFetch(`${serverUrl}/entities/${entityId}/assemblies`, requestOptions).then(handleResponse);
}

export function getById(entityId, id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return cachingFetch(`${serverUrl}/entities/${entityId}/assemblies/${id}`, requestOptions).then(handleResponse);
}

export function create(entityId, attributes) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(attributes)
  };
  return fetch(`${serverUrl}/entities/${entityId}/assemblies`, requestOptions).then(handleResponse);
}

export function updateById(entityId, id, attributes) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(attributes)
  };

  return fetch(`${serverUrl}/entities/${entityId}/assemblies/${id}`, requestOptions).then(handleResponse);
}

export function deleteById(entityId, id) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/entities/${entityId}/assemblies/${id}`, requestOptions).then(handleResponse);
}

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

  return cachingFetch(
    `${serverUrl}/entities/${entityId}/groups?include=flows`,
    requestOptions
  ).then(handleResponse);
}

export function getById(id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return cachingFetch(`${serverUrl}/groups/${id}`, requestOptions).then(
    handleResponse
  );
}

export function create(attributes) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(attributes)
  };
  return fetch(`${serverUrl}/groups`, requestOptions).then(handleResponse);
}

export function update(item) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  };

  return fetch(`${serverUrl}/groups/${item.id}`, requestOptions).then(
    handleResponse
  );
}

export function deleteById(item) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader()
  };
  return fetch(`${serverUrl}/groups/${item.id}`, requestOptions).then(
    handleResponse
  );
}

export function rearrange(id, fromIndex, toIndex) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fromIndex,
      toIndex
    })
  };

  return fetch(`${serverUrl}/groups/${id}/rearrange`, requestOptions).then(
    handleResponse
  );
}

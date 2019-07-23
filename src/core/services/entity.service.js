import { authHeader } from 'core/helpers/auth-header';
import { cachingFetch } from 'core/helpers/cached-fetch';
import { handleResponse } from 'core/helpers/common';

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

export function getAllByProjectId(id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return cachingFetch(
    `${serverUrl}/projects/${id}/entities`,
    requestOptions
  ).then(handleResponse);
}

export function getById(id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return cachingFetch(
    `${serverUrl}/entities/${id}?include=project`,
    requestOptions
  ).then(handleResponse);
}

export function create(entity) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(entity)
  };

  return fetch(`${serverUrl}/entities`, requestOptions).then(handleResponse);
}

export function update(entity) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(entity)
  };

  return fetch(`${serverUrl}/entities/${entity.id}`, requestOptions).then(
    handleResponse
  );
}

export function deleteById(id) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/entities/${id}`, requestOptions).then(
    handleResponse
  );
}

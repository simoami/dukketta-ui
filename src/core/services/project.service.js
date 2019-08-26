import { authHeader } from 'core/helpers/auth-header';
import { cachingFetch } from 'core/helpers/cached-fetch';
import { handleResponse } from 'core/helpers/common';

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

export function getAll() {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return cachingFetch(
    `${serverUrl}/projects?include=entities`,
    requestOptions
  ).then(handleResponse);
}

export function getById(id, options = {}) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader(),
    ...options
  };

  return cachingFetch(
    `${serverUrl}/projects/${id}?include=entities`,
    requestOptions
  ).then(handleResponse);
}

export function create(project) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(project)
  };

  return fetch(`${serverUrl}/projects?include=entities`, requestOptions).then(
    handleResponse
  );
}

export function update(project) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(project)
  };

  return fetch(
    `${serverUrl}/projects/${project.id}?include=entities`,
    requestOptions
  ).then(handleResponse);
}

export function updateVisibility(data) {
  const { id, visible } = data;
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ visible })
  };

  return fetch(`${serverUrl}/projects/${id}/visibility`, requestOptions).then(
    handleResponse
  );
}

export function deleteById(id) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/projects/${id}`, requestOptions).then(
    handleResponse
  );
}

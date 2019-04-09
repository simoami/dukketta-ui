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

  return cachingFetch(`${serverUrl}/users/me/projects?filter[include]=entities`, requestOptions).then(handleResponse);
}

export function getById(id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return cachingFetch(`${serverUrl}/projects/${id}?filter[include]=entities`, requestOptions).then(handleResponse);
}

export function create(project) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(project)
  };

  return fetch(`${serverUrl}/projects?filter[include]=entities`, requestOptions).then(handleResponse);
}

export function update(project) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(project)
  };

  return fetch(`${serverUrl}/projects/${project.id}?filter[include]=entities`, requestOptions).then(handleResponse);
}

export function deleteById(id) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/projects/${id}`, requestOptions).then(handleResponse);
}

import { authHeader } from 'core/helpers/auth-header';
import { cachingFetch } from 'core/helpers/cached-fetch';
import { handleResponse } from 'core/helpers/common';

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

export function getAllByGroupId(id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };
  return cachingFetch(`${serverUrl}/group/${id}/flows`, requestOptions).then(
    handleResponse
  );
}

export function getById(id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };
  return cachingFetch(
    `${serverUrl}/flows/${id}?include=project`,
    requestOptions
  ).then(handleResponse);
}

export function create(attributes) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(attributes)
  };

  return fetch(`${serverUrl}/flows`, requestOptions).then(handleResponse);
}

export function updateById(id, attributes) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(attributes)
  };

  return fetch(`${serverUrl}/flows/${id}?include=project`, requestOptions).then(
    handleResponse
  );
}

export function deleteById(id) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/flows/${id}`, requestOptions).then(handleResponse);
}

export function rearrange(id, fromIndex, toIndex, toGroupId) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fromIndex,
      toIndex,
      toGroupId
    })
  };

  return fetch(`${serverUrl}/flows/${id}/rearrange`, requestOptions).then(
    handleResponse
  );
}

export function duplicateById(id, attributes) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(attributes)
  };

  return fetch(`${serverUrl}/flows/${id}/duplicate`, requestOptions).then(
    handleResponse
  );
}

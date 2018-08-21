import { authHeader } from 'core/helpers/auth-header';

export const flowService = {
  getAllByAssemblyId,
  getById,
  create,
  updateById,
  deleteById
};

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

function getAllByAssemblyId(id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/assembly/${id}/flows`, requestOptions).then(handleResponse);
}

function getById(id) {

  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };
  return fetch(`${serverUrl}/flows/${id}`, requestOptions).then(handleResponse);
}

function create(attributes) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(attributes)
  };

  return fetch(`${serverUrl}/flows`, requestOptions).then(handleResponse);
}

function updateById(id, attributes) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(attributes)
  };

  return fetch(`${serverUrl}/flows/${id}`, requestOptions).then(handleResponse);
}

function deleteById(id) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/flows/${id}`, requestOptions).then(handleResponse);
}

function handleResponse(response) {
  if (!response.ok) {
    return response.json()
      .then((res) => {
        return Promise.reject(res && res.error ? res.error.message : response.statusText)
      });
  }
  if (response.status === 401) {
    return Promise.reject('Unauthorized');
  }
  if (response.status === 204 || response.status === 205) {
    return null;
  }
  return response.json();
}

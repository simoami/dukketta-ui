import { authHeader } from 'core/helpers/auth-header';
import { handleResponse } from 'core/helpers/common';

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

export function getByFlowId(id) {

  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };
  return fetch(`${serverUrl}/flows/${id}/pricing`, requestOptions).then(handleResponse);
}

export function updateByFlowId(id, data) {

  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  };
  return fetch(`${serverUrl}/flows/${id}/pricing`, requestOptions).then(handleResponse);
}

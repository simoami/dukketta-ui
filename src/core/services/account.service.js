import { cachingFetch } from 'core/helpers/cached-fetch';
import { handleResponse } from 'core/helpers/common';

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

export function list() {
  const requestOptions = {
    headers: { 'Content-Type': 'application/json' },
    method: 'GET'
  };
  return cachingFetch(`${serverUrl}/accounts`, requestOptions).then(
    handleResponse
  );
}

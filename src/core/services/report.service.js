import { authHeader } from 'core/helpers/auth-header';
import { handleResponse } from 'core/helpers/common';

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

export function getBalanceSheetReport(model, id, period) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };
  return fetch(`${serverUrl}/reports/balanceSheet/${model}/${id}?period=${period}`, requestOptions).then(handleResponse);
}

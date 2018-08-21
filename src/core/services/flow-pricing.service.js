import { authHeader } from 'core/helpers/auth-header';

export const flowPricingService = {
  getByFlowId,
  updateByFlowId
};

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

function getByFlowId(id) {

  // const cashValues = [0,120,0,0,0,0,0,0,0,0,0,0];
  // const recognitionValues = [0,0,120,0,0,0,0,0,0,0,0,0];
  // const invoiceValues = [120,0,0,0,0,0,0,0,0,0,0,0];

  // const data = {
  //   cash: cashValues,
  //   recognition: recognitionValues,
  //   invoice: invoiceValues
  // };
  // return Promise.resolve(data);

  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };
  return fetch(`${serverUrl}/flows/${id}/pricing`, requestOptions).then(handleResponse);
}

function updateByFlowId(id, data) {

  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  };
  return fetch(`${serverUrl}/flows/${id}/pricing`, requestOptions).then(handleResponse);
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

import { authHeader } from 'core/helpers/auth-header';

export const flowPricingService = {
  getByFlowId,
  updateByFlowId
};

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

function getByFlowId(/*id*/) {

  const cashValues = [0,120,0,0,0,0,0,0,0,0,0,0];
  const recognitionValues = [0,0,120,0,0,0,0,0,0,0,0,0];
  const invoiceValues = [120,0,0,0,0,0,0,0,0,0,0,0];

  const data = {
    cash: cashValues,
    recognition: recognitionValues,
    invoice: invoiceValues
  };

  // const data = [
  //   { name: 'Cash'},
  //   { name: 'Recognition'},
  //   { name: 'Invoice'}
  // ];

  // cashValues.forEach((v, index) => {
  //   data[0][`m${index+1}`] = v;
  // });
  // recognitionValues.forEach((v, index) => {
  //   data[1][`m${index+1}`] = v;
  // });
  // invoiceValues.forEach((v, index) => {
  //   data[2][`m${index+1}`] = v;
  // });

  // const requestOptions = {
  //   method: 'GET',
  //   headers: authHeader()
  // };
  // return fetch(`${serverUrl}/assembly/${id}/flows`, requestOptions).then(handleResponse);
  return Promise.resolve(data);
}

function updateByFlowId(id, data) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  };

  return fetch(`${serverUrl}/flow-pricing/${id}`, requestOptions).then(handleResponse);
}


function handleResponse(response) {
  if (!response.ok) {
    return Promise.reject(response.statusText);
  }
  if (response.status === 204 || response.status === 205) {
    return null;
  }
  return response.json();
}

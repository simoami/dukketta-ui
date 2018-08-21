import { authHeader } from 'core/helpers/auth-header';

export const flowForecastingService = {
  getByFlowId,
  updateByFlowId
};

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

function getByFlowId(id) {

  // const priceValues = [0,0,0,0,0,0,0,0,0,0];
  // const priceGrowthValues = [0,3,3,3,3,3,3,3,3,3];
  // const priceGrowthType = ['percent','percent','percent','percent','percent','percent','percent','percent','percent','percent'];
  // const quantityValues = [0,0,0,0,0,0,0,0,0,0];
  // const quantityGrowthValues = [0,3,3,3,3,3,3,3,3,3];
  // const quantityGrowthType = ['percent','percent','percent','percent','percent','percent','percent','percent','percent','percent'];
  //
  // const data = {
  //   price: priceValues,
  //   priceGrowth: priceGrowthValues,
  //   priceGrowthType: priceGrowthType,
  //   quantity: quantityValues,
  //   quantityGrowth: quantityGrowthValues,
  //   quantityGrowthType: quantityGrowthType
  // };
  // return Promise.resolve(data);

  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };
  return fetch(`${serverUrl}/flows/${id}/growth`, requestOptions).then(handleResponse);
}

function updateByFlowId(id, data) {

  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  };
  return fetch(`${serverUrl}/flows/${id}/growth`, requestOptions).then(handleResponse);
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

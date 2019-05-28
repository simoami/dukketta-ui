import { authHeader } from 'core/helpers/auth-header';
import { cachingFetch } from 'core/helpers/cached-fetch';
import { handleResponse } from 'core/helpers/common';

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

export function getBalanceSheetReport(model, id, period, scope = '', minYears) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };
  return cachingFetch(`${serverUrl}/reports/balanceSheet/${model}/${id}?period=${period}&scope=${scope || ''}&minYears=${minYears}`, requestOptions).then(handleResponse);
}

export function getCashFlowReport(model, id, period, scope = '', minYears) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };
  return cachingFetch(`${serverUrl}/reports/cashFlow/${model}/${id}?period=${period}&scope=${scope || ''}&minYears=${minYears}`, requestOptions).then(handleResponse);
}

export function getProfitLossReport(model, id, period, scope = '', minYears) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };
  return cachingFetch(`${serverUrl}/reports/profitLoss/${model}/${id}?period=${period}&scope=${scope || ''}&minYears=${minYears}`, requestOptions).then(handleResponse);
}

export function getAmortizationSchedule(loanData) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(loanData)
  };
  return cachingFetch(`${serverUrl}/reports/amortizationSchedule`, requestOptions).then(handleResponse);
}

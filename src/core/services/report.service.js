import ApiService from './api.service';

export async function getBalanceSheetReport(
  model,
  id,
  period,
  scope = '',
  minYears
) {
  return await ApiService.getCached(
    `/reports/balanceSheet/${model}/${id}?period=${period}&scope=${scope ||
      ''}&minYears=${minYears}`
  );
}

export async function getCashFlowReport(
  model,
  id,
  period,
  scope = '',
  minYears
) {
  return await ApiService.getCached(
    `/reports/cashFlow/${model}/${id}?period=${period}&scope=${scope ||
      ''}&minYears=${minYears}`
  );
}

export async function getProfitLossReport(
  model,
  id,
  period,
  scope = '',
  minYears
) {
  return await ApiService.getCached(
    `/reports/profitLoss/${model}/${id}?period=${period}&scope=${scope ||
      ''}&minYears=${minYears}`
  );
}

export async function getAmortizationSchedule(loanData) {
  return await ApiService.post('/reports/amortizationSchedule', loanData);
}

import ApiService from './api.service'

export function getBalanceSheetReport (
  model,
  id,
  period,
  scope = '',
  minYears
) {
  return ApiService.getCached(
    `/reports/balanceSheet/${model}/${id}?period=${period}&scope=${scope ||
      ''}&minYears=${minYears}`
  )
}

export function getCashFlowReport (
  model,
  id,
  period,
  scope = '',
  minYears
) {
  return ApiService.getCached(
    `/reports/cashFlow/${model}/${id}?period=${period}&scope=${scope ||
      ''}&minYears=${minYears}`
  )
}

export function getProfitLossReport (
  model,
  id,
  period,
  scope = '',
  minYears
) {
  return ApiService.getCached(
    `/reports/profitLoss/${model}/${id}?period=${period}&scope=${scope ||
      ''}&minYears=${minYears}`
  )
}

export function getAmortizationSchedule (loanData) {
  return ApiService.post('/reports/amortizationSchedule', loanData)
}

import { ApiService } from './api.service'

const apiService = new ApiService()

export function getBalanceSheetReport(
  model: string,
  id: string,
  period: string,
  scope = '',
  minYears: number,
) {
  return apiService.get(
    `/reports/balanceSheet/${model}/${id}/json?period=${period}&scope=${
      scope || ''
    }&minYears=${minYears}`,
  )
}

export function getCashFlowReport(
  model: string,
  id: string,
  period: string,
  scope = '',
  minYears: number,
) {
  return apiService.get(
    `/reports/cashFlow/${model}/${id}/json?period=${period}&scope=${
      scope || ''
    }&minYears=${minYears}`,
  )
}

export function getProfitLossReport(
  model: string,
  id: string,
  period: string,
  scope = '',
  minYears: number,
) {
  return apiService.get(
    `/reports/profitLoss/${model}/${id}/json?period=${period}&scope=${
      scope || ''
    }&minYears=${minYears}`,
  )
}

export function getAmortizationSchedule(loanData: object) {
  return apiService.post('/reports/amortizationSchedule', loanData)
}

export function getSignedUrlForDownload(data: object) {
  return apiService.post('/reports/download', data)
}

import ApiService from './api.service'

export function list (params) {
  return ApiService.getCached('/members', { params })
}

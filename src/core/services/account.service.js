import ApiService from './api.service'

export function list () {
  return ApiService.getCached('/accounts')
}

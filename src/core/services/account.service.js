import ApiService from './api.service';

export async function list() {
  return await ApiService.getCached('/accounts');
}

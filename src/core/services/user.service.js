import { authHeader } from 'core/helpers/auth-header';
import { cachingFetch } from 'core/helpers/cached-fetch';
import { handleResponse } from 'core/helpers/common';
import ApiService from './api.service';

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

export async function login(email, password) {
  try {
    return await ApiService.post('/auth/login', { email, password });
  } catch (err) {
    const {
      response: { data, status, statusText }
    } = err;
    let message = data ? data.error : statusText;
    if (status === 401) {
      message = 'Authentication failed';
    } else if (status === 404) {
      message = 'User not found';
    }
    throw new Error(message);
  }
  // .then(userId => getById(userId))
  // .then((user) => {
  //   localStorage.setItem('user', JSON.stringify(user));
  //   return user;
  // });
}

export async function logout() {
  await ApiService.get('/auth/logout');
  return true;
}

export async function getProfile() {
  return await ApiService.getCached('/profile');
}

export async function updateProfile(data) {
  return await ApiService.put('/profile', data);
}

export function getById(id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return cachingFetch(`${serverUrl}/users/${id}`, requestOptions).then(
    handleResponse
  );
}

export async function register(user) {
  const res = await ApiService.post('/users', user);
  if (res.status === 422) {
    throw new Error('Email already exists');
  }
  if (!res.ok) {
    throw new Error(res.statusText);
  }
  return res.data;
}

export async function updateById(id, user) {
  return await ApiService.put(`/users/${id}`, user);
}

export async function changePassword(oldPassword, newPassword) {
  return await ApiService.post('/users/change-password', {
    oldPassword,
    newPassword
  });
}

export async function recoverPassword(email) {
  return await ApiService.post('/users/reset', { email });
}

export async function resetPassword(password, token) {
  return await ApiService.post(`/users/reset-password?access_token=${token}`, {
    newPassword: password
  });
}

export async function verifyEmail() {
  return await ApiService.post('/users/verify');
}

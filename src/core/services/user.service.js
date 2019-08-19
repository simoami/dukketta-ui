import { authHeader } from 'core/helpers/auth-header';
import { cachingFetch } from 'core/helpers/cached-fetch';
import { handleResponse } from 'core/helpers/common';

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

export function login(email, password) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  };

  return fetch(`${serverUrl}/auth/login`, requestOptions).then(response => {
    if (!response.ok) {
      let message = response.statusText;
      if (response.status === 401) {
        message = 'Authentication failed';
      } else if (response.status === 404) {
        message = 'User not found';
      }
      return Promise.reject(new Error(message));
    }
    return response.json();
  });
  // .then(token => {
  //   // login successful if there's a jwt token in the response
  //   if (!token || !token.token) {
  //     return Promise.reject(token);
  //   }
  //   return token;
  //   // store user details and jwt token in local storage to keep user logged in between page refreshes
  //   // token.expires = new Date(
  //   //   new Date().getTime() + token.maxAge * 1000
  //   // ).toISOString();
  //   // localStorage.setItem('token', JSON.stringify(token));
  //   // return token.userId;
  // });
  // .then(userId => getById(userId))
  // .then((user) => {
  //   localStorage.setItem('user', JSON.stringify(user));
  //   return user;
  // });
}

export function logout() {
  const requestOptions = {
    method: 'GET'
    // headers: authHeader()
  };

  // remove user from local storage to log user out
  // localStorage.removeItem('user');
  // localStorage.removeItem('token');

  return fetch(`${serverUrl}/auth/logout`, requestOptions).then(() => true);
}

export function getProfile() {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return cachingFetch(`${serverUrl}/profile`, requestOptions).then(
    handleResponse
  );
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

export function register(user) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  };

  return fetch(`${serverUrl}/users`, requestOptions).then(response => {
    if (response.status === 422) {
      return Promise.reject('Email already exists');
    }
    // if (!response.ok) {
    //   return Promise.reject(response.statusText);
    // }
    return response.json();
  });
}

export function updateById(id, user) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  };

  return fetch(`${serverUrl}/users/${id}`, requestOptions).then(handleResponse);
}

export function changePassword(oldPassword, newPassword) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ oldPassword, newPassword })
  };

  return fetch(`${serverUrl}/users/change-password`, requestOptions).then(
    handleResponse
  );
}

export function recoverPassword(email) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  };

  return fetch(`${serverUrl}/users/reset`, requestOptions).then(handleResponse);
}

export function resetPassword(password, token) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ newPassword: password })
  };

  return fetch(
    `${serverUrl}/users/reset-password?access_token=${token}`,
    requestOptions
  ).then(handleResponse);
}

export function verifyEmail() {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' }
  };
  return fetch(`${serverUrl}/users/verify`, requestOptions).then(
    handleResponse
  );
}

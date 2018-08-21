import { authHeader } from 'core/helpers/auth-header';

export const userService = {
  login,
  logout,
  register,
  getById,
  updateById,
  changePassword,
  recoverPassword,
  resetPassword,
  verifyEmail
};

const apiServer = __CONFIG__.apiServer;
const serverUrl = `${apiServer.url}${apiServer.basePath}`;

function login(email, password) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  };

  return fetch(`${serverUrl}/users/login`, requestOptions)
    .then(response => {
      if (!response.ok) {
        return Promise.reject(response.statusText);
      }

      return response.json();
    })
    .then(token => {
      // login successful if there's a jwt token in the response
      if (!token && token.id) {
        return Promise.reject('Login failed');
      }
      // store user details and jwt token in local storage to keep user logged in between page refreshes
      token.expires = new Date(new Date().getTime() + (token.ttl * 1000)).toISOString();
      localStorage.setItem('token', JSON.stringify(token));
      return token.userId;
    });
    // .then(userId => getById(userId))
    // .then((user) => {
    //   localStorage.setItem('user', JSON.stringify(user));
    //   return user;
    // });
}

function logout() {
  const requestOptions = {
    method: 'POST',
    headers: authHeader()
  };

  // remove user from local storage to log user out
  localStorage.removeItem('user');
  localStorage.removeItem('token');

  return fetch(`${serverUrl}/users/logout`, requestOptions)
    .then(() => {
      return true;
    });
}

function getById(id) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader()
  };

  return fetch(`${serverUrl}/users/${id}`, requestOptions).then(handleResponse);
}

function register(user) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  };

  return fetch(`${serverUrl}/users`, requestOptions)
    .then(response => {
      if (response.status === 422) {
        return Promise.reject('Email already exists');
      }
      if (!response.ok) {
        return Promise.reject(response.statusText);
      }
      return response.json();
    });
}

function updateById(id, user) {
  const requestOptions = {
    method: 'PUT',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify(user)
  };

  return fetch(`${serverUrl}/users/${id}`, requestOptions).then(handleResponse);
}

function changePassword(oldPassword, newPassword) {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ oldPassword, newPassword })
  };

  return fetch(`${serverUrl}/users/change-password`, requestOptions).then(handleResponse);
}

function recoverPassword(email) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  };

  return fetch(`${serverUrl}/users/reset`, requestOptions).then(handleResponse);
}

function resetPassword(password, token) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ newPassword: password })
  };

  return fetch(`${serverUrl}/users/reset-password?access_token=${token}`, requestOptions).then(handleResponse);
}

function verifyEmail() {
  const requestOptions = {
    method: 'POST',
    headers: { ...authHeader(), 'Content-Type': 'application/json' }
  };
  return fetch(`${serverUrl}/users/verify`, requestOptions).then(handleResponse);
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

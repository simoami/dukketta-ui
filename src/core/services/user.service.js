import ApiService from './api.service'

export async function login (email, password) {
  try {
    return await ApiService.post('/auth/login', { email, password })
  } catch (err) {
    const {
      response: { data, status, statusText },
    } = err
    let message = data ? data.error : statusText
    if (status === 401) {
      message = 'Authentication failed'
    } else if (status === 404) {
      message = 'User not found'
    }
    throw new Error(message)
  }
  // .then(userId => getById(userId))
  // .then((user) => {
  //   localStorage.setItem('user', JSON.stringify(user));
  //   return user;
  // });
}

export async function logout () {
  await ApiService.get('/auth/logout')
  return true
}

export function getProfile () {
  return ApiService.getCached('/profile')
}

export function updateProfile (data) {
  return ApiService.put('/profile', data)
}

export function getById (id) {
  return ApiService.getCached(`/users/${id}`)
}

export async function register (user) {
  const res = await ApiService.post('/users', user)
  if (res.status === 422) {
    throw new Error('Email already exists')
  }
  if (!res.ok) {
    throw new Error(res.statusText)
  }
  return res.data
}

export function updateById (id, user) {
  return ApiService.put(`/users/${id}`, user)
}

export function changePassword (oldPassword, newPassword) {
  return ApiService.post('/users/change-password', {
    oldPassword,
    newPassword,
  })
}

export function recoverPassword (email) {
  return ApiService.post('/users/reset', { email })
}

export function resetPassword (password, token) {
  return ApiService.post(`/users/reset-password?access_token=${token}`, {
    newPassword: password,
  })
}

export function verifyEmail () {
  return ApiService.post('/users/verify')
}

export function list (params) {
  return ApiService.getCached('/users', { params })
}

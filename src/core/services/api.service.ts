import axios, { AxiosInstance, AxiosPromise, AxiosRequestConfig, AxiosResponse } from 'axios'

let loggingOut = false

const refreshTokenURL = '/auth/refresh'

const NO_REFRESH_401_PATHS = [
  '/auth/login',
  '/auth/2fa',
  '/auth/verify-token',
  '/users/change-password',
  '/users/me/password',
  '/auth/reset-password/recover',
]

const defaultBaseUrl = `${import.meta.env.VITE_API_SERVER_URL}${
  import.meta.env.VITE_API_SERVER_BASE_PATH
}`

export class ApiService {
  _401interceptor?: number
  _refreshInstance: AxiosInstance
  _logoutCb?: Function
  _tokenUpdater?: AxiosPromise

  constructor(baseURL: string = defaultBaseUrl) {
    axios.defaults.baseURL = baseURL
    axios.defaults.headers.common['X-Access-Type'] = 'web'

    this.mount401Interceptor()
    this.setHeader()
    this._refreshInstance = axios.create({
      timeout: 1000,
    })
  }

  setLogoutCb(cb: Function) {
    this._logoutCb = cb
  }

  setHeader() {
    axios.defaults.headers.common['Content-Type'] = 'application/json'
  }

  removeHeader() {
    axios.defaults.headers.common = {}
  }

  get<D extends object, R = any>(url: string, config?: AxiosRequestConfig<D>) {
    return axios.get<D, AxiosResponse<R>>(url, config)
  }

  post<D extends object, R = any>(url: string, data?: D, config?: AxiosRequestConfig<D>) {
    return axios.post<D, AxiosResponse<R>>(url, data, config)
  }

  put<D extends object, R = any>(url: string, data?: D, config?: AxiosRequestConfig<D>) {
    return axios.put<D, AxiosResponse<R>>(url, data, config)
  }

  patch<D extends object, R = any>(url: string, data?: D, config?: AxiosRequestConfig<D>) {
    return axios.patch<D, AxiosResponse<R>>(url, data, config)
  }

  delete<D extends object, R = any>(url: string, config?: AxiosRequestConfig<D>) {
    return axios.delete<D, AxiosResponse<R>>(url, config)
  }

  /**
   * Check if a 401 response should not trigger a token refresh
   * @param {String} url
   */
  _whitelisted401(url: string) {
    const match = NO_REFRESH_401_PATHS.some((p) => url.indexOf(p) > -1)
    return !!match
  }

  /**
   * -----------------------------------
   * 401 (unauthorized) interceptor
   * -----------------------------------
   *
   * This will capture 401 http status code
   * which is unauthorized, so you can auto log out
   * user or refresh their tokens.
   *
   */
  mount401Interceptor() {
    this._401interceptor = axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config
        const isUnauthorized = error?.response?.status === 401
        const needRefresh = isUnauthorized && !originalRequest._retry
        // error.response.data &&
        // error.response.data.code === tokenStatuses.expired
        const whitelisted = this._whitelisted401(originalRequest.url)
        // if error is from a login attempt, don't refresh tokens, let it thru
        if (whitelisted || !isUnauthorized) {
          throw error
        }
        // if error comes from 401 but not because a refresh is needed don't let it thru
        if (!needRefresh) {
          // clear cookies
          if (!loggingOut && typeof this._logoutCb === 'function') {
            // prevent duplicate logouts
            loggingOut = true
            // call the logout callback to clear token cookies and go to the login page
            await this._logoutCb()
          }
          return Promise.reject(error)
        }

        try {
          originalRequest._retry = true
          this.unmount401Interceptor()
          await this.refreshToken(refreshTokenURL)
          return axios(originalRequest)
        } catch (e) {
          console.error(e)
          if (typeof this._logoutCb === 'function') this._logoutCb()
          // throw original error if refresh tokrn also returned a 401
          else return Promise.reject(error)
        } finally {
          this.mount401Interceptor()
        }
      },
    )
  }

  async refreshToken(refreshTokenURL: string) {
    if (!this._tokenUpdater) {
      this._tokenUpdater = this._refreshInstance.post(refreshTokenURL).finally(() => {
        this._tokenUpdater = undefined
      })
    }
    return this._tokenUpdater
  }

  unmount401Interceptor() {
    // Eject the interceptor
    if (this._401interceptor) {
      axios.interceptors.response.eject(this._401interceptor)
    }
  }
}

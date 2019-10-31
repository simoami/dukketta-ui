import axios from 'axios'

let loggingOut = false
let tokenUpdater = null
// const tokenStatuses = {
//   expired: 'expired',
//   bad: 'bad',
//   incorrect: 'incorrect',
//   revoked: 'revoked',
//   badSignature: 'bad-signature',
// }

const refreshTokenURL = '/auth/refresh'

const ApiService = {
  _401interceptor: null,
  init (baseURL) {
    axios.defaults.baseURL = baseURL
    axios.defaults.headers.common['X-Access-Type'] = 'web'
    this.mount401Interceptor()
    this.setHeader()
    this.refreshInstance = axios.create({
      timeout: 1000,
    })
    // this.refreshInstance.defaults.headers.common.mode = 'web'
  },

  setLogoutCb (cb) {
    this.logoutCb = cb
  },

  setHeader () {
    axios.defaults.headers.common['Content-Type'] = 'application/json'
  },

  removeHeader () {
    axios.defaults.headers.common = {}
  },

  get (...args) {
    return axios.get(...args)
  },

  getCached (...args) {
    return axios.get(...args)
  },

  post (...args) {
    return axios.post(...args)
  },

  put (...args) {
    return axios.put(...args)
  },

  delete (...args) {
    return axios.delete(...args)
  },

  /**
   * Perform a custom Axios request.
   *
   * data is an object containing the following properties:
   *  - method
   *  - url
   *  - data ... request payload
   *  - auth (optional)
   *    - username
   *    - password
   **/
  customRequest (data) {
    return axios(data)
  },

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
  mount401Interceptor () {
    this._401interceptor = axios.interceptors.response.use(
      response => response,
      async error => {
        const originalRequest = error.config
        const isUnauthorized = error &&
          error.response &&
          error.response.status === 401
        const needRefresh = isUnauthorized
        // error.response.data &&
        // error.response.data.code === tokenStatuses.expired
        const isLogin = originalRequest.url.indexOf('/login') > -1
        // if error comes from login call, let it thru
        if (isLogin || !isUnauthorized) {
          throw error
        }
        // if error comes from 401 but not because a refresh is needed not let it thru
        if (!needRefresh) {
          if (!loggingOut) {
            // prevent duplicate logouts
            loggingOut = true
            // call the logout callback to clear token cookies and go to the login page
            await this.logoutCb()
          }
          return
        }

        try {
          await this.refreshToken(refreshTokenURL)
          // workaround for https://github.com/axios/axios/issues/1628
          originalRequest.baseURL = originalRequest.url
          originalRequest.url = ''
          return axios(originalRequest)
        } catch (e) {
          console.error(e)
          this.logoutCb()
          // throw error
        }
      }
    )
  },

  async refreshToken (refreshTokenURL) {
    if (!tokenUpdater) {
      tokenUpdater = this.refreshInstance.post(refreshTokenURL, { stateful: true })
        .finally(() => {
          tokenUpdater = null
        })
    }
    return tokenUpdater
  },

  unmount401Interceptor () {
    // Eject the interceptor
    axios.interceptors.response.eject(this._401interceptor)
  },
}

export default ApiService

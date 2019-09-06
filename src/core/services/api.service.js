import axios from 'axios';

let loggingOut = false;

const ApiService = {
  _401interceptor: null,
  init(baseURL) {
    axios.defaults.baseURL = baseURL;
    this.mount401Interceptor();
    this.setHeader();
  },

  setLogoutCb(cb) {
    this.logoutCb = cb;
  },

  setHeader() {
    axios.defaults.headers.common['Content-Type'] = 'application/json';
  },

  removeHeader() {
    axios.defaults.headers.common = {};
  },

  get(resource) {
    return axios.get(resource);
  },

  getCached(resource) {
    return axios.get(resource);
  },

  post(resource, data) {
    return axios.post(resource, data);
  },

  put(resource, data) {
    return axios.put(resource, data);
  },

  delete(resource) {
    return axios.delete(resource);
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
  customRequest(data) {
    return axios(data);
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
  mount401Interceptor() {
    this._401interceptor = axios.interceptors.response.use(
      response => response,
      async error => {
        if (error.config.url.indexOf('/login') > -1) throw error;
        if (error.response.status === 401) {
          if (!loggingOut) {
            // prevent duplicate logouts
            loggingOut = true;
            // logout to clear token cookies
            await this.logoutCb();
            // reload allows current url to be captured
            window.location.reload();
            return;
          }
          // throw error;
        }
        // If error was not 401 just reject as is
        throw error;
      }
    );
  },

  unmount401Interceptor() {
    // Eject the interceptor
    axios.interceptors.response.eject(this._401interceptor);
  }
};

export default ApiService;

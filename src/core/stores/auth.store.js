import { observable, action, runInAction } from 'mobx'
import { AuthService, ApiService } from 'core/services'
import Cookies from 'js-cookie'
import { notifyWarning, notifyInfo, notifyError } from 'components/Notifications'
import { extractError } from '../helpers/common'

// let user = JSON.parse(localStorage.getItem('user'));
// let token = JSON.parse(localStorage.getItem('token'));

// const loggedIn =
//   token && token.expires ? new Date(token.expires) > new Date() : false;
// const initialState = { loggedIn, token };

// const initialState = {
//   loggedIn: Cookies.get('loggedIn') == 'true'
// };
// const initialState = { loggedIn, token };

export default class AuthStore {
  @observable loggingIn = false;
  // @observable loggedIn = initialState.loggedIn;

  constructor(userStore) {
    this.userStore = userStore
    ApiService.setLogoutCb(this.logout)
  }

  get loggedIn() {
    return Cookies.get('loggedIn') === 'true'
  }

  @action
  loginWithEmailPassword = async (email, password) => {
    this.loggingIn = true
    this.userStore.clearProfile()
    try {
      const res = await AuthService.loginWithEmailPassword(email, password)
      const { data } = res

      runInAction(() => {
        this.loggingIn = false
      })
      return data
    } finally {
      runInAction(() => {
        this.loggingIn = false
      })
    }
  };

  @action
  loginWith2FA = async (code, token) => {
    this.loggingIn = true
    this.userStore.clearProfile()
    try {
      const res = await AuthService.loginWith2FA(code, token)
      const { data } = res

      runInAction(() => {
        this.loggingIn = false
      })
      return data
    } finally {
      runInAction(() => {
        this.loggingIn = false
      })
    }
  };

  @action
  logout = async redirect => {
    // this.loggedIn = false;
    this.userStore.clearProfile()
    // Cookies.remove('loggedIn');
    await AuthService.logout()
    if (!redirect) return
    const redirectUrl = `${__CONFIG__.publicUrl.replace(
      '{subdomain}',
      'app'
    )}/auth/login`
    window.location.replace(redirectUrl)
  };

  @action
  register = async data => {
    await AuthService.register(data)
  };

  @action
  resendVerification = async userId => {
    try {
      await AuthService.resendVerification(userId)
      notifyInfo('Verification resent')
    } catch (err) {
      notifyError(extractError(err))
      throw err
    }
  };

  @action
  requireLogin = () => {
    notifyWarning(
      'Your session expired. Please log back in to resume your session.'
    )
    this.logout()
  };

  @action
  recoverPassword = async email => {
    this.error = null
    this.busy = true

    try {
      await AuthService.recoverPassword(email)
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  @action
  resetPassword = async (password, token) => {
    return AuthService.resetPassword(password, token)
  };
}

import { observable, action, runInAction, makeObservable } from 'mobx';
import { AuthService } from '@/core/services'
import Cookies from 'js-cookie'
import { notifyWarning, notifyError } from '@/components/Notifications'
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
  loggingIn = false;
  busy: boolean = false
  userStore: any
  error?: Error
  // @observable loggedIn = initialState.loggedIn;

  constructor(userStore: any) {
    makeObservable(this, {
      loggingIn: observable,
      loginWithEmailPassword: action,
      loginWith2FA: action,
      logout: action,
      register: action,
      requireLogin: action,
      recoverPassword: action,
      resetPassword: action
    });

    this.userStore = userStore
    AuthService.setLogoutCb(this.logout)
  }

  get loggedIn() {
    return Cookies.get('loggedIn') === 'true'
  }

  loginWithEmailPassword = async (email: string, password: string) => {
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

  loginWith2FA = async (code: string, token: string) => {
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

  logout = async (redirect: boolean = false) => {
    // this.loggedIn = false;
    this.userStore.clearProfile()
    // Cookies.remove('loggedIn');
    await AuthService.logout()
    if (!redirect) return
    const redirectUrl = import.meta.env.VITE_PUBLIC_URL.replace('/{subdomain}', '/auth/login')
    window.location.replace(redirectUrl)
  };

  register = async (data: any) => {
    await AuthService.register(data)
  };

  requireLogin = () => {
    notifyWarning('Your session expired. Please log back in to resume your session.')
    this.logout()
  };

  recoverPassword = async (email: string) => {
    this.error = undefined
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

  resetPassword = async (password: string, token: string) => {
    return AuthService.resetPassword(password, token)
  };
}

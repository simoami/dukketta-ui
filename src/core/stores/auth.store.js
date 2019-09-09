import { observable, action, runInAction } from 'mobx';
import { UserService, ApiService } from 'core/services';
import Cookies from 'js-cookie';

// import history from 'core/helpers/history';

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
  @observable me = null; //initialState.token && initialState.token.userId;

  constructor(userStore, notificationStore) {
    this.userStore = userStore;
    this.notificationStore = notificationStore;
    ApiService.setLogoutCb(this.logout);
  }

  get loggedIn() {
    return Cookies.get('loggedIn') == 'true';
  }

  @action
  login = async (email, password) => {
    this.loggingIn = true;
    this.error = null;

    this.userStore.clearProfile();
    try {
      const userId = await UserService.login(email, password);
      runInAction(() => {
        this.me = userId;
        this.loggingIn = false;
      });
    } catch (err) {
      runInAction(() => {
        this.loggingIn = false;
        this.error = err;
      });
      throw err;
    }
    // .then(() => {
    // const profile = this.userStore.profile;
    // if (profile) {
    //   this.notificationStore.info(`Welcome back ${profile.firstName}`);
    //   return;
    // }
    // return UserService.getProfile().then(profile => {
    //   this.userStore.setProfile(profile);
    //   this.notificationStore.info(`Welcome back ${profile.firstName}`);
    // });
    // })
  };

  @action
  logout = async redirect => {
    this.error = null;
    this.me = null;
    // this.loggedIn = false;
    this.userStore.clearProfile();
    // Cookies.remove('loggedIn');
    await UserService.logout();
    if (!redirect) return;
    let redirectUrl = `${__CONFIG__.publicUrl.replace(
      '{subdomain}',
      'app'
    )}/login`;
    window.location.replace(redirectUrl);
  };

  @action
  requireLogin = () => {
    this.notificationStore.warning(
      'Your session expired. Please log back in to resume your session.'
    );
    this.logout();
  };
}

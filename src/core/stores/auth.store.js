import { observable, action, runInAction } from 'mobx';
import { UserService } from 'core/services';
import Cookies from 'js-cookie';

// import history from 'core/helpers/history';

// let user = JSON.parse(localStorage.getItem('user'));
// let token = JSON.parse(localStorage.getItem('token'));

// const loggedIn =
//   token && token.expires ? new Date(token.expires) > new Date() : false;
// const initialState = { loggedIn, token };

const initialState = {
  loggedIn: Cookies.get('loggedIn') == 'true'
};
// const initialState = { loggedIn, token };

export default class AuthStore {
  @observable loggingIn = false;
  @observable loggedIn = initialState.loggedIn;
  @observable me = null; //initialState.token && initialState.token.userId;

  constructor(userStore, notificationStore) {
    this.userStore = userStore;
    this.notificationStore = notificationStore;
  }

  get targetUrl() {
    return Cookies.get('targetUrl');
  }

  setTargetUrl(targetUrl) {
    // TODO make domain dynamic
    Cookies.set('targetUrl', targetUrl, {
      path: '/',
      domain: 'dukketta.local'
    });
  }

  deleteTargetUrl() {
    Cookies.remove('targetUrl', {
      path: '/',
      domain: 'dukketta.local'
    });
  }

  @action
  login = (email, password) => {
    this.loggingIn = true;
    this.error = null;

    this.userStore.clearProfile();

    return UserService.login(email, password)
      .then(userId => {
        runInAction(() => {
          this.me = userId;
          this.loggingIn = false;
          this.loggedIn = true;
          // this.targetUrl = localStorage.getItem('targetUrl');
          // localStorage.removeItem('targetUrl');
        });
      })
      .then(() => {
        // const profile = this.userStore.profile;
        // if (profile) {
        //   this.notificationStore.info(`Welcome back ${profile.firstName}`);
        //   return;
        // }
        // return UserService.getProfile().then(profile => {
        //   this.userStore.setProfile(profile);
        //   this.notificationStore.info(`Welcome back ${profile.firstName}`);
        // });
      })
      .catch(error => {
        runInAction(() => {
          let message = error.message;
          if (error.statusCode === 401) {
            if (error.locked) {
              message = 'Account locked. Please try again after 5 minutes';
            } else if (error.attemptsLeft <= 3) {
              message = `Invalid credentials. ${
                error.attemptsLeft
              } attempt(s) left`;
            } else {
              message = 'Invalid credentials. Please try again';
            }
          }
          this.loggingIn = false;
          this.error = message;
        });
      });
  };

  @action
  logout = () => {
    this.error = null;
    this.me = null;
    this.loggedIn = false;
    this.userStore.clearProfile();
    Cookies.remove('loggedIn');
    this.deleteTargetUrl();
    return UserService.logout().then(() => {
      let redirectUrl = `${__CONFIG__.publicUrl.replace(
        '{subdomain}',
        'app'
      )}/login`;
      window.location.replace(redirectUrl);
    });
  };

  @action
  requireLogin = () => {
    this.notificationStore.warning(
      'Your session expired. Please log back in to resume your session.'
    );
    this.logout();
  };
}

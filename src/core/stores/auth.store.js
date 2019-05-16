import { observable, action, runInAction } from 'mobx';
import { UserService } from 'core/services';

// let user = JSON.parse(localStorage.getItem('user'));
let token = JSON.parse(localStorage.getItem('token'));

const loggedIn = token && token.expires ? new Date(token.expires) > new Date() : false;
const initialState = { loggedIn, token };

export default class AuthStore {

  @observable loggingIn = false;
  @observable loggedIn = initialState.loggedIn;
  @observable targetUrl = '';
  @observable me = initialState.token && initialState.token.userId;

  constructor(userStore, notificationStore) {
    this.userStore = userStore;
    this.notificationStore = notificationStore;
  }

  @action
  login = (email, password) => {

    this.loggingIn = true;
    this.error = null;

    this.userStore.clearProfile();

    return UserService.login(email, password)
      .then(
        (userId) => {
          runInAction(() => {
            this.me = userId;
            this.loggedIn = true;
            this.loggingIn = false;
            this.targetUrl = localStorage.getItem('targetUrl');
            localStorage.removeItem('targetUrl');
          });
        })
      .then(() => {
        const profile = this.userStore.profile;
        if (profile) {
          this.notificationStore.info(`Welcome back ${profile.firstName}`);
          return;
        }
        return UserService.getById('me')
          .then((profile) => {
            this.userStore.setProfile(profile);
            this.notificationStore.info(`Welcome back ${profile.firstName}`);
          });
      })
      .catch(
        (error) => {
          runInAction(() => {
            this.loggingIn = false;
            this.error = error;
          });
        });

  };

  @action
  logout = () => {

    this.error = null;
    this.loggedIn = false;
    this.me = null;
    this.targetUrl = '';
    this.userStore.clearProfile();
    return UserService.logout();
  };

  @action
  requireLogin = () => {

    this.loggedIn = false;
    this.me = null;
    localStorage.removeItem('token');
    this.notificationStore.warning('Your session expired. Please log back in to resume your session.');
  };

}

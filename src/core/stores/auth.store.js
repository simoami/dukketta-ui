import { observable, action, runInAction } from 'mobx';

let user = JSON.parse(localStorage.getItem('user'));
let token = JSON.parse(localStorage.getItem('token'));

const loggedIn = token && token.expires ? new Date(token.expires) > new Date() : false;
const initialState = { loggedIn, user };

export default class AuthStore {

  @observable loggingIn = false;
  @observable loggedIn = initialState.loggedIn;
  @observable targetUrl = '';
  @observable me = initialState.user;

  constructor(service, notificationStore) {
    this.service = service;
    this.notificationStore = notificationStore;
  }

  @action
  login = (email, password) => {

    this.loggingIn = true;
    this.error = null;

    return this.service.login(email, password)
      .then(
        user => {
          runInAction(() => {
            this.me = user;
            this.loggedIn = true;
            this.loggingIn = false;
            this.targetUrl = localStorage.getItem('targetUrl');
            localStorage.removeItem('targetUrl');
            this.notificationStore.info(`Welcome back ${user.firstName}`);
          });
        },
        error => {
          runInAction(() => {
            this.loggingIn = false;
            this.error = error;
          });
        }
      );
  };

  @action
  logout = () => {

    this.error = null;
    this.loggedIn = false;
    this.me = null;
    this.targetUrl = '';
    return this.service.logout();
  };

  @action
  requireLogin = () => {

    this.loggedIn = false;
    this.me = null;
    localStorage.removeItem('token');
    this.notificationStore.warning('Your session expired. Please log back in to resume your session.');
  };

}

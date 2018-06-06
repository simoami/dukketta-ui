import { observable, action, runInAction } from 'mobx';

let user = JSON.parse(localStorage.getItem('user'));
let token = JSON.parse(localStorage.getItem('token'));

const loggedIn = token && token.expires ? new Date(token.expires) > new Date() : false;
const initialState = { loggedIn, user, targetUrl: '/' };

export default class AuthStore {

  @observable loggingIn = false;
  @observable loggedIn = initialState.loggedIn;
  @observable targetUrl = initialState.targetUrl;
  @observable me = initialState.user;

  constructor(service) {
    this.service = service;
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
    return this.service.logout();
  };

  @action
  setTargetUrl = (targetUrl) => {

    this.targetUrl = targetUrl || initialState.targetUrl;
  };


  }

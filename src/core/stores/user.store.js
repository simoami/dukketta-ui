import { observable, action, runInAction } from 'mobx';

export default class UserStore {

  @observable user = null;
  @observable error = null;
  @observable registering = false;
  @observable registered = false;

  constructor(service, notificationStore) {
    this.service = service;
    this.notificationStore = notificationStore;
  }

  @action
  register(user) {

    this.registering = true;
    this.error = null;

    this.service.register(user)
      .then(
        user => {
          runInAction(() => {
            this.registering = false;
            this.registered = true;
            this.user = user;
            this.notificationStore.info('You have successfully registered.');
          });
        },
        error => {
          runInAction(() => {
            this.registering = false;
            this.error = error;
          });
        }
      );
  }

  @action
  recoverPassword(user) {

    this.error = null;

    this.service.recoverPassword(user)
      .then(
        user => {
          runInAction(() => {
            this.user = user;
            this.notificationStore.info('A valid email was sent to you with details to reset your password.');
          });
        },
        error => {
          runInAction(() => {
            this.error = error;
            this.notificationStore.error(error);
          });
        }
      );
  }

  @action
  resetPassword(password) {

    this.error = null;

    this.service.resetPassword(password)
      .then(
        user => {
          runInAction(() => {
            this.user = user;
            this.notificationStore.info('Your password was successfully updated.');
          });
        },
        error => {
          runInAction(() => {
            this.error = error;
            this.notificationStore.error(error);
          });
        }
      );
  }

}

import { observable, action, runInAction } from 'mobx';

export default class UserStore {

  @observable user = null;
  @observable error = null;
  @observable registering = false;
  @observable registered = false;
  @observable processing = false;

  constructor(service, notificationStore) {
    this.service = service;
    this.notificationStore = notificationStore;
  }

  @action
  register(user) {

    this.registering = true;
    this.registered = false;
    this.error = null;

    this.service.register(user)
      .then(
        user => {
          runInAction(() => {
            this.registering = false;
            this.registered = true;
            this.user = user;
            this.notificationStore.info('You have successfully registered');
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
  recoverPassword(email) {

    this.error = null;
    this.processing = true;

    this.service.recoverPassword(email)
      .then(
        () => {
          runInAction(() => {
            this.processing = false;
            this.notificationStore.info('A recovery email was sent');
          });
        },
        error => {
          runInAction(() => {
            this.processing = false;
            this.error = error;
          });
        }
      );
  }

  @action
  resetPassword(password, token) {

    this.error = null;
    this.processing = true;

    this.service.resetPassword(password, token)
      .then(
        () => {
          runInAction(() => {
            this.processing = false;
            this.notificationStore.info('Your password was successfully updated');
          });
        },
        error => {
          runInAction(() => {
            this.processing = false;
            this.error = error;
            this.notificationStore.error(error);
          });
        }
      );
  }

}

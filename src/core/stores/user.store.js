import { observable, action, runInAction } from 'mobx';
import notificationStore from 'core/stores/notification.store';

export default class UserStore {

  @observable user = null;
  @observable error = null;
  @observable registering = false;
  @observable registered = false;

  constructor(service) {
    this.service = service;
  }

  @action
  register(user) {

    this.registering = true;

    this.service.register(user)
      .then(
        user => {
          runInAction(() => {
            this.registering = false;
            this.registered = true;
            this.user = user;
            notificationStore.info('You have successfully registered.');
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

    this.service.recoverPassword(user)
      .then(
        user => {
          runInAction(() => {
            this.user = user;
            notificationStore.info('A valid email was sent to you with details to reset your password.');
          });
        },
        error => {
          runInAction(() => {
            this.error = error;
            notificationStore.error(error);
          });
        }
      );
  }

  @action
  resetPassword(password) {

    this.service.resetPassword(password)
      .then(
        user => {
          runInAction(() => {
            this.user = user;
            notificationStore.info('Your password was successfully updated.');
          });
        },
        error => {
          runInAction(() => {
            this.error = error;
            notificationStore.error(error);
          });
        }
      );
  }

}

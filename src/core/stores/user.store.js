import { observable, action, runInAction } from 'mobx';
import { userService as service } from 'core/services';
import notificationStore from 'core/stores/notification.store';

class UserStore {

  @observable user = null;
  @observable error = null;
  @observable registering = false;
  @observable registered = false;


  @action
  register(user) {

    this.registering = true;

    service.register(user)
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

    service.recoverPassword(user)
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

    service.resetPassword(password)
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

const store = new UserStore();

export default store;
export { UserStore };
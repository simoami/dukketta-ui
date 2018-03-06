import { observable, action, runInAction } from 'mobx';
import { userService as service } from 'core/services';
import notificationStore from 'core/stores/notification.store';

let user = JSON.parse(localStorage.getItem('user'));
let token = JSON.parse(localStorage.getItem('token'));

const loggedIn = token && token.expires ? new Date(token.expires) > new Date() : false;
const initialState = { loggedIn, user };

class AuthStore {

  @observable loggingIn = false;
  @observable loggedIn = initialState.loggedIn;
  @observable me = initialState.user;

  @action
  login(email, password) {

    this.loggingIn = true;

    return service.login(email, password)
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
            notificationStore.error(error);
          });
        }
      );
  }

  @action
  logout() {
    this.loggedIn = false;
    this.me = null;
    return service.logout();
  }

}

const store = new AuthStore();

export default store;
export { AuthStore };

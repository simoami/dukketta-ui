import { observable, action, runInAction } from 'mobx';
import { AccountService } from 'core/services';

export default class AccountStore {
  @observable accounts = [];
  @observable userAccounts = [];
  @observable busy = false;
  @observable error = null;

  constructor(authStore, notificationStore) {
    this.authStore = authStore;
    this.notificationStore = notificationStore;
  }

  @action
  getUserAccounts = () => {
    this.busy = true;
    // this.userAccounts = [];
    this.error = null;

    return AccountService.list().then(
      data => {
        runInAction(() => {
          this.busy = false;
          this.userAccounts = data.accounts;
        });
        return data.accounts;
      },
      error => {
        runInAction(() => {
          this.busy = false;
          this.error = error;
          if (error.statusCode === 401) {
            this.authStore.requireLogin();
            return;
          }
          this.notificationStore.error(error.message);
        });
      }
    );
  };
}

import { observable, action, runInAction } from 'mobx';
import { AccountService } from 'core/services';

export default class AccountStore {
  @observable userAccounts = [];
  @observable busy = false;
  @observable error = null;

  constructor(authStore, notificationStore) {
    this.authStore = authStore;
    this.notificationStore = notificationStore;
  }

  @action
  getUserAccounts = async () => {
    // this.userAccounts = [];
    this.busy = true;
    this.error = null;

    try {
      const res = await AccountService.list();
      const {
        data: { accounts }
      } = res;
      runInAction(() => (this.userAccounts = accounts));
      return accounts;
    } catch (err) {
      runInAction(() => (this.error = err));
      // this.notificationStore.error(err.message);
      throw err;
    } finally {
      runInAction(() => (this.busy = false));
    }
  };
}

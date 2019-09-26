import { action, observable, runInAction, computed } from 'mobx';
import { DashboardService } from 'core/services';

export default class DashboardStore {
  constructor(notificationStore, authStore) {
    this.notificationStore = notificationStore;
    this.authStore = authStore;
  }

  @observable
  dashboards = [];
  @observable
  activeDashboardId = null;
  @observable
  loading = false;
  @observable
  error = null;

  @action
  getAll = async () => {
    this.busy = true;
    this.error = null;

    DashboardService.list().then(
      items => {
        runInAction(() => {
          this.busy = false;
          this.dashboards = items;
        });
      },
      error => {
        runInAction(() => {
          this.busy = false;
          this.error = error;
          // this.notificationStore.error(error.message);
        });
      }
    );
  };

  @computed get defaultDashboardId() {
    return (
      this.dashboards.length > 0 &&
      (this.dashboards.find(d => d.isDefault === true).id ||
        this.dashboards[0].id)
    );
  }

  @action
  setActiveDashboard = id => {
    this.activeDashboardId = id;
  };
}

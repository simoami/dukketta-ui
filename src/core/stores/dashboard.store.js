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
    this.loading = true;
    this.error = null;

    DashboardService.getAll()
      .then(
        items => {
          runInAction(() => {
            this.loading = false;
            this.dashboards = items;
          });
        },
        error => {
          runInAction(() => {
            this.loading = false;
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

  @computed get defaultDashboardId() {
    return this.dashboards.length > 0 && (this.dashboards.find(d => d.isDefault === true).id || this.dashboards[0].id);
  }

  @action
  setActiveDashboard = id => {
    this.activeDashboardId = id;
  };
}

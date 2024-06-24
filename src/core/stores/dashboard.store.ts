import { action, observable, runInAction, computed, makeObservable } from 'mobx';
import { DashboardService } from '@/core/services'

export default class DashboardStore {
  constructor(authStore) {
    makeObservable(this, {
      dashboards: observable,
      activeDashboardId: observable,
      loading: observable,
      error: observable,
      getAll: action,
      defaultDashboardId: computed,
      setActiveDashboard: action
    });

    this.authStore = authStore
  }

  dashboards = [];

  activeDashboardId = null;

  loading = false;

  error = null;

  getAll = async () => {
    this.busy = true
    this.error = null

    DashboardService.list().then(
      (items) => {
        runInAction(() => {
          this.busy = false
          this.dashboards = items
        })
      },
      (error) => {
        runInAction(() => {
          this.busy = false
          this.error = error
          // notifyError(error.message);
        })
      },
    )
  };

  get defaultDashboardId() {
    return (
      this.dashboards.length > 0 &&
      (this.dashboards.find((d) => d.isDefault === true).id || this.dashboards[0].id)
    )
  }

  setActiveDashboard = (id) => {
    this.activeDashboardId = id
  };
}

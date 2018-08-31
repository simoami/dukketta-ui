import { observable, action, runInAction } from 'mobx';
import { ReportService } from 'core/services';

export default class ReportStore {

  @observable bsReport = null;
  @observable error = null;
  @observable bsReportLoading = false;

  constructor(notificationStore, authStore) {
    this.notificationStore = notificationStore;
    this.authStore = authStore;
  }

  @action.bound
  getFlowBSReport(id, period) {

    this.bsReportLoading = true;
    this.bsReport = null;
    this.error = null;

    return ReportService.getBalanceSheetReport('flow', id, period)
      .then(
        report => {
          runInAction(() => {
            this.bsReportLoading = false;
            this.bsReport = report;
          });
        },
        error => {
          runInAction(() => {
            this.bsReportLoading = false;
            this.error = error;
            if (error.statusCode === 401) {
              this.authStore.requireLogin();
              return;
            }
            this.notificationStore.error(error.message);
          });
        }
      );
  }
}

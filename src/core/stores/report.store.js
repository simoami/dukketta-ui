import { observable, action, runInAction } from 'mobx';
import { ReportService } from 'core/services';

export default class ReportStore {

  @observable bsReport = null;
  @observable bsReportCat = null;
  @observable bsReportLoading = false;
  @observable cfReport = null;
  @observable cfReportCat = null;
  @observable cfReportLoading = false;
  @observable plReport = null;
  @observable plReportCat = null;
  @observable plReportLoading = false;
  @observable error = null;

  constructor(notificationStore, authStore) {
    this.notificationStore = notificationStore;
    this.authStore = authStore;
  }

  @action.bound
  getFlowBSReport(id, period) {

    this.bsReportLoading = true;
    this.bsReport = null;
    this.error = null;

    return ReportService.getBalanceSheetReport('flow', id, period, false)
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

  @action.bound
  getFlowBSReportCat(id, period) {

    this.bsReportLoading = true;
    this.bsReportCat = null;
    this.error = null;

    return ReportService.getBalanceSheetReport('flow', id, period, true)
      .then(
        report => {
          runInAction(() => {
            this.bsReportLoading = false;
            this.bsReportCat = report;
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

  @action.bound
  getFlowCFReport(id, period) {

    this.cfReportLoading = true;
    this.cfReport = null;
    this.error = null;

    return ReportService.getCashFlowReport('flow', id, period, false)
      .then(
        report => {
          runInAction(() => {
            this.cfReportLoading = false;
            this.cfReport = report;
          });
        },
        error => {
          runInAction(() => {
            this.cfReportLoading = false;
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

  @action.bound
  getFlowCFReportCat(id, period) {

    this.cfReportLoading = true;
    this.cfReportCat = null;
    this.error = null;

    return ReportService.getCashFlowReport('flow', id, period, true)
      .then(
        report => {
          runInAction(() => {
            this.cfReportLoading = false;
            this.cfReportCat = report;
          });
        },
        error => {
          runInAction(() => {
            this.cfReportLoading = false;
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

  @action.bound
  getFlowPLReport(id, period) {

    this.plReportLoading = true;
    this.plReport = null;
    this.error = null;

    return ReportService.getProfitLossReport('flow', id, period, false)
      .then(
        report => {
          runInAction(() => {
            this.plReportLoading = false;
            this.plReport = report;
          });
        },
        error => {
          runInAction(() => {
            this.plReportLoading = false;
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

  @action.bound
  getFlowPLReportCat(id, period) {

    this.plReportLoading = true;
    this.plReportCat = null;
    this.error = null;

    return ReportService.getProfitLossReport('flow', id, period, true)
      .then(
        report => {
          runInAction(() => {
            this.plReportLoading = false;
            this.plReportCat = report;
          });
        },
        error => {
          runInAction(() => {
            this.plReportLoading = false;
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

import { observable, action, runInAction } from 'mobx';
import { ReportService } from 'core/services';

export default class ReportStore {

  @observable bsReport = null;
  @observable bsReportLoading = false;
  @observable cfReport = null;
  @observable cfReportLoading = false;
  @observable plReport = null;
  @observable plReportLoading = false;
  @observable amortization = null;
  @observable busy = false;
  @observable error = null;

  constructor(notificationStore, authStore) {
    this.notificationStore = notificationStore;
    this.authStore = authStore;
  }

  @action
  getBSReport = (type, id, period, scope, minYears = 0) => {

    this.bsReportLoading = true;
    this.bsReport = null;
    this.error = null;

    return ReportService.getBalanceSheetReport(type, id, period, scope, minYears)
      .then(
        data => {
          runInAction(() => {
            this.bsReportLoading = false;
            this.bsReport = data.report;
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

  @action
  getCFReport = (type, id, period, scope, minYears = 0) => {

    this.cfReportLoading = true;
    this.cfReport = null;
    this.error = null;

    return ReportService.getCashFlowReport(type, id, period, scope, minYears)
      .then(
        data => {
          runInAction(() => {
            this.cfReportLoading = false;
            this.cfReport = data.report;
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

  @action
  getPLReport = (type, id, period, scope, minYears = 0) => {

    this.plReportLoading = true;
    this.plReport = null;
    this.error = null;

    return ReportService.getProfitLossReport(type, id, period, scope, minYears)
      .then(
        data => {
          runInAction(() => {
            this.plReportLoading = false;
            this.plReport = data.report;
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
  
  @action
  getAmortizationSchedule = (loanData) => {

    this.busy = true;
    this.amortization = null;
    this.error = null;

    return ReportService.getAmortizationSchedule(loanData)
      .then(
        res => {
          runInAction(() => {
            this.busy = false;
            this.amortization = res.data;
          });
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
  }
}

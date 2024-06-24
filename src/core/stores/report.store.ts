import { observable, action, runInAction, makeObservable } from 'mobx';
import { ReportService } from '@/core/services'
import {
  formatOptions,
  negativeOptions,
} from '@/components/ReportComponents/ReportConfigurePopover'
import { notifyError } from '@/components/Notifications'
import { extractError } from '../helpers/common'

export default class ReportStore {
  bsReport = null;
  bsReportLoading = false;
  cfReport = null;
  cfReportLoading = false;
  plReport = null;
  plReportLoading = false;
  amortization = null;
  busy = false;
  error = null;
  config = {
    displayNumbersIn: formatOptions[0].value,
    showNegativeNumbersAs: negativeOptions[0].value,
    hideZeroValues: false,
    hideEmptyRows: false,
  };

  getBSReport = async (type, id, period, scope, minYears = 0) => {
    this.bsReportLoading = true
    this.bsReport = null
    this.error = null

    try {
      const res = await ReportService.getBalanceSheetReport(type, id, period, scope, minYears)
      const {
        data: { report },
      } = res
      runInAction(() => (this.bsReport = report))
      return report
    } catch (err) {
      runInAction(() => (this.error = err))
      // notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.bsReportLoading = false))
    }
  };

  getCFReport = async (type, id, period, scope, minYears = 0) => {
    this.cfReportLoading = true
    this.cfReport = null
    this.error = null

    try {
      const res = await ReportService.getCashFlowReport(type, id, period, scope, minYears)
      const {
        data: { report },
      } = res
      runInAction(() => (this.cfReport = report))
      return report
    } catch (err) {
      runInAction(() => (this.error = err))
      // notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.cfReportLoading = false))
    }
  };

  getPLReport = async (type, id, period, scope, minYears = 0) => {
    this.plReportLoading = true
    this.plReport = null
    this.error = null

    try {
      const res = await ReportService.getProfitLossReport(type, id, period, scope, minYears)
      const {
        data: { report },
      } = res
      runInAction(() => (this.plReport = report))
      return report
    } catch (err) {
      runInAction(() => (this.error = err))
      // notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.plReportLoading = false))
    }
  };

  getAmortizationSchedule = async (loanData) => {
    this.busy = true
    this.error = null

    try {
      const res = await ReportService.getAmortizationSchedule(loanData)
      const {
        data: { amortization },
      } = res
      runInAction(() => (this.amortization = amortization))
      return amortization
    } catch (err) {
      runInAction(() => (this.error = err))
      runInAction(() => (this.amortization = []))
      notifyError(extractError(err))
      throw err
    } finally {
      runInAction(() => (this.busy = false))
    }
  };

  getSignedUrlForDownload = async (data) => {
    this.error = null

    try {
      const res = await ReportService.getSignedUrlForDownload(data)
      const {
        data: { url },
      } = res
      return url
    } catch (err) {
      runInAction(() => (this.error = err))
      notifyError(extractError(err))
      throw err
    }
  };

  setConfig = (config) => {
    this.config = config
  };

  constructor() {
    makeObservable(this, {
      bsReport: observable,
      bsReportLoading: observable,
      cfReport: observable,
      cfReportLoading: observable,
      plReport: observable,
      plReportLoading: observable,
      amortization: observable,
      busy: observable,
      error: observable,
      config: observable,
      getBSReport: action,
      getCFReport: action,
      getPLReport: action,
      getAmortizationSchedule: action,
      getSignedUrlForDownload: action,
      setConfig: action
    });
  }
}

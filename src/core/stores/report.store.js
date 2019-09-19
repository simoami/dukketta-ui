import { observable, action, runInAction } from 'mobx'
import { ReportService } from 'core/services'

import {
  formatOptions,
  negativeOptions
} from 'components/ReportComponents/ReportConfigurePopover'

export default class ReportStore {
  @observable bsReport = null
  @observable bsReportLoading = false
  @observable cfReport = null
  @observable cfReportLoading = false
  @observable plReport = null
  @observable plReportLoading = false
  @observable amortization = null
  @observable busy = false
  @observable error = null
  @observable config = {
    displayNumbersIn: formatOptions[0].value,
    showNegativeNumbersAs: negativeOptions[0].value,
    hideZeroValues: false,
    hideEmptyRows: false
  }

  constructor(notificationStore) {
    this.notificationStore = notificationStore
  }

  @action
  getBSReport = async (type, id, period, scope, minYears = 0) => {
    this.bsReportLoading = true
    this.bsReport = null
    this.error = null

    try {
      const res = await ReportService.getBalanceSheetReport(
        type,
        id,
        period,
        scope,
        minYears
      )
      const {
        data: { report }
      } = res
      runInAction(() => (this.bsReport = report))
      return report
    } catch (err) {
      runInAction(() => (this.error = err))
      // this.notificationStore.error(err.message)
      throw err
    } finally {
      runInAction(() => (this.bsReportLoading = false))
    }
  }

  @action
  getCFReport = async (type, id, period, scope, minYears = 0) => {
    this.cfReportLoading = true
    this.cfReport = null
    this.error = null

    try {
      const res = await ReportService.getCashFlowReport(
        type,
        id,
        period,
        scope,
        minYears
      )
      const {
        data: { report }
      } = res
      runInAction(() => (this.cfReport = report))
      return report
    } catch (err) {
      runInAction(() => (this.error = err))
      // this.notificationStore.error(err.message)
      throw err
    } finally {
      runInAction(() => (this.cfReportLoading = false))
    }
  }

  @action
  getPLReport = async (type, id, period, scope, minYears = 0) => {
    this.plReportLoading = true
    this.plReport = null
    this.error = null

    try {
      const res = await ReportService.getProfitLossReport(
        type,
        id,
        period,
        scope,
        minYears
      )
      const {
        data: { report }
      } = res
      runInAction(() => (this.plReport = report))
      return report
    } catch (err) {
      runInAction(() => (this.error = err))
      // this.notificationStore.error(err.message)
      throw err
    } finally {
      runInAction(() => (this.plReportLoading = false))
    }
  }

  @action
  getAmortizationSchedule = async loanData => {
    this.busy = true
    this.amortization = null
    this.error = null

    try {
      const res = await ReportService.getAmortizationSchedule(loanData)
      const {
        data: { amortization }
      } = res
      runInAction(() => (this.amortization = amortization))
      return amortization
    } catch (err) {
      runInAction(() => (this.error = err))
      this.notificationStore.error(err.message)
      throw err
    } finally {
      runInAction(() => (this.cfReportLoading = false))
    }
  }

  @action
  setConfig = config => {
    this.config = config
    console.log(JSON.stringify(this.config, null, 2)) // TODO: Cleanup
  }
}

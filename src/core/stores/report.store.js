import { observable, action, runInAction } from 'mobx'
import { ReportService } from 'core/services'
import {
  formatOptions,
  negativeOptions,
} from 'components/ReportComponents/ReportConfigurePopover'
import { notifyError } from 'components/Notifications'
import { extractError } from '../helpers/common'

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
    hideEmptyRows: false,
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
        minYears,
      )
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
        minYears,
      )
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
        minYears,
      )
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
  }

  @action
  getAmortizationSchedule = async loanData => {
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
  }

  @action
  getSignedUrlForDownload = async data => {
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
  }

  @action
  setConfig = config => {
    this.config = config
  }
}

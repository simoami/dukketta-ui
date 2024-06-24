import React from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { withStyles } from '@material-ui/core/styles'
import CircularProgress from '@material-ui/core/CircularProgress'
import EmptyState from '@/components/EmptyState'
import BrokenReportImage from '@/components/SvgIcons/BrokenReport'
import Report from '@/components/ReportComponents/Report'
import ReportItem from '@/components/ReportComponents/ReportItem'
import ReportHeader from '@/components/ReportComponents/ReportHeader'
import ReportFooter from '@/components/ReportComponents/ReportFooter'
import { FormattedDate } from 'react-intl'
import { parseISO } from 'date-fns'
import compose from '@shopify/react-compose'

const styles = () => ({
  root: {
    position: 'relative',
    overflowX: 'auto',
    overflowY: 'hidden',
    '-webkit-overflow-scrolling': 'touch',
    maxWidth: '100%',
    minWidth: 40,
    minHeight: 250,
    display: 'inline-block',
  },
  loading: {
    position: 'absolute',
    top: '45%',
    left: 'calc(50% - 12px)',
  },
})

class PLReport extends React.Component {
  componentDidMount() {
    this.loadData(this.props.flowId)
  }

  componentDidUpdate(prevProps) {
    const { flowId: prevFlowId, period: prevPeriod } = prevProps
    const { flowId, period } = this.props
    if (flowId !== prevFlowId || period !== prevPeriod) {
      this.loadData(this.props.flowId)
    }
  }

  loadData = (id) => {
    this.props.getReport('flow', id, this.props.period)
  }

  getReport(report) {
    const { startPeriod, fiscalStartMonth, currency, period, config } = this.props
    const entries = report.data
    const labels = report.dataLabels
    const reportDate = parseISO(report.date)
    const duration = Math.round(report.duration / 10) / 100
    const range = labels.length > 0 ? [labels[0], labels[labels.length - 1]] : [labels[0]]

    return (
      <>
        <ReportHeader
          subtitle="Profit & Loss"
          meta={range.join(' — ')}
          currency={currency}
          config={config}
        />
        <Report
          startPeriod={startPeriod}
          fiscalStartMonth={fiscalStartMonth}
          labels={labels}
          currency={currency}
          period={period}
          config={config}
        >
          {entries.map((entry, index) => (
            <ReportItem key={index} type="flow" report={entry} />
          ))}
        </Report>
        <ReportFooter>
          Generated on <FormattedDate value={reportDate} format="report-date-time" /> in {duration}s
        </ReportFooter>
      </>
    )
  }

  render() {
    const { classes, report, reportLoading, error } = this.props

    const emptyStateProps = {
      header: 'Something went wrong',
      description: 'Please try again',
      image: <BrokenReportImage />,
      imageWidth: 80,
      imageHeight: 80,
    }

    const noDataProps = {
      header: 'This flow has no profit or loss',
    }

    return (
      <Observer>
        {() => (
          <div className={classes.root}>
            {reportLoading && (
              <CircularProgress color="inherit" size={24} className={classes.loading} />
            )}
            {!reportLoading && error && <EmptyState {...emptyStateProps} />}
            {!reportLoading && report && report.data && report.data.length === 0 && (
              <EmptyState {...noDataProps} />
            )}
            {!reportLoading &&
              report &&
              report.data &&
              report.data.length > 0 &&
              this.getReport(report)}
          </div>
        )}
      </Observer>
    )
  }
}

PLReport.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string,
  startPeriod: PropTypes.instanceOf(Date),
  fiscalStartMonth: PropTypes.number,
  currency: PropTypes.oneOf(['usd', 'eur']),
  period: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
}

const mapStateToProps = (stores) => ({
  report: stores.reportStore.plReport,
  reportLoading: stores.reportStore.plReportLoading,
  error: stores.reportStore.error,
  getReport: stores.reportStore.getPLReport,
  config: stores.reportStore.config,
})

export default compose(withStyles(styles), inject(mapStateToProps))(PLReport)

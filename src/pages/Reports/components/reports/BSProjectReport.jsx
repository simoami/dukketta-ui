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
    '-webkit-overflow-scrolling': 'touch',
    maxWidth: '100%',
    minWidth: 40,
    minHeight: 250,
    display: 'flex',
    flexDirection: 'column',
  },
  loading: {
    position: 'absolute',
    top: '45%',
    left: 'calc(50% - 12px)',
  },
  notMatching: {
    padding: '0 2px',
    boxSizing: 'border-box',
    '& > span': {
      background: 'rgba(255, 0, 0, 0.7)',
      borderRadius: 2,
      display: 'block',
      fontWeight: 500,
      height: '100%',
    },
  },
})

class BSProjectReport extends React.Component {
  componentDidMount() {
    this.loadData()
  }

  componentDidUpdate(prevProps) {
    const { projectId: prevProjectId, period: prevPeriod, scope: prevScope } = prevProps
    const { projectId, period, scope } = this.props
    if (projectId !== prevProjectId || period !== prevPeriod || scope !== prevScope) {
      this.loadData()
    }
  }

  loadData = () => {
    const { projectId, period, scope } = this.props
    this.props.getReport('project', projectId, period, scope)
  }

  getReport = (report) => {
    const { startPeriod, fiscalStartMonth, currency, period, config } = this.props
    const reportDate = parseISO(report.date)
    const duration = Math.round(report.duration / 10) / 100
    const entries = report.data
    const labels = report.dataLabels
    const range = labels.length > 0 ? [labels[0], labels[labels.length - 1]] : [labels[0]]

    return (
      <>
        <ReportHeader
          title={report.name}
          subtitle="Balance Sheet"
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
            <ReportItem key={index} type="project" report={entry} />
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

    return (
      <Observer>
        {() => (
          <div className={classes.root}>
            {reportLoading && (
              <CircularProgress color="inherit" size={24} className={classes.loading} />
            )}
            {!reportLoading && error && <EmptyState {...emptyStateProps} />}
            {report && this.getReport(report)}
          </div>
        )}
      </Observer>
    )
  }
}

BSProjectReport.propTypes = {
  classes: PropTypes.object.isRequired,
  projectId: PropTypes.string,
  startPeriod: PropTypes.instanceOf(Date),
  fiscalStartMonth: PropTypes.number,
  currency: PropTypes.oneOf(['usd', 'eur']),
  period: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  scope: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
}

const mapStateToProps = (stores) => ({
  report: stores.reportStore.bsReport,
  reportLoading: stores.reportStore.bsReportLoading,
  error: stores.reportStore.error,
  getReport: stores.reportStore.getBSReport,
  config: stores.reportStore.config,
})

export default compose(withStyles(styles), inject(mapStateToProps))(BSProjectReport)

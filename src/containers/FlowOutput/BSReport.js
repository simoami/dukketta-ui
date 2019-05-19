import React from 'react';
import PropTypes from 'prop-types';
import {inject, observer} from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import CircularProgress       from '@material-ui/core/CircularProgress';
import EmptyState             from 'components/EmptyState';
import BrokenReportImage      from 'components/SvgIcons/BrokenReport';
import Report                 from 'components/ReportComponents/Report';
import ReportItem             from 'components/ReportComponents/ReportItem';

const styles = () => ({
  root: {
    position: 'relative',
    overflowX: 'auto',
    overflowY: 'hidden',
    '-webkit-overflow-scrolling': 'touch',
    maxWidth: '100%',
    minWidth: 40,
    minHeight: 250,
    display: 'inline-block'
  },
  loading: {
    position: 'absolute',
    top: '45%',
    left: 'calc(50% - 12px)'

  }
});
const mapStateToProps = stores => ({
  report: stores.reportStore.bsReport,
  reportLoading: stores.reportStore.bsReportLoading,
  error: stores.reportStore.error,
  getReport: stores.reportStore.getBSReport
});

@inject(mapStateToProps)
@observer
class BSReport extends React.Component {

  componentDidMount() {

    this.loadData(this.props.flowId);
  }

  componentDidUpdate(prevProps) {

    const { flowId: prevFlowId, period: prevPeriod } = prevProps;
    const { flowId, period } = this.props;
    if (flowId !== prevFlowId || period !== prevPeriod) {
      this.loadData(this.props.flowId);
    }
  }

  loadData = (id) => {

    this.props.getReport('flow', id, this.props.period);
  };

  getReport = (report) => {

    const { startPeriod, fiscalStartMonth, currency, period } = this.props;

    const liabilitiesEquity = report[1];
    const liabilities = liabilitiesEquity.items[0];
    const equity = liabilitiesEquity.items[1];
    const columns = Math.max(
      (liabilitiesEquity.total || []).length,
      (liabilities.total || []).length,
      (equity.total || []).length
    );

    const entries = report.filter(k => k !== 'flows');

    return (
      <Report columns={columns} startPeriod={startPeriod} fiscalStartMonth={fiscalStartMonth} currency={currency} period={period}>
        { entries.map((entry, index) => <ReportItem key={index} report={entry} />) }
      </Report>
    );
  };

  render() {

    const { classes, report, reportLoading, error } = this.props;

    const emptyStateProps = {
      header: 'Something went wrong :(',
      description: 'Please try again.',
      image: <BrokenReportImage />,
      imageWidth: 80,
      imageHeight: 80
    };

    return (
      <div className={classes.root}>
        { reportLoading && <CircularProgress color="inherit" size={24} className={classes.loading} /> }
        {!reportLoading && error &&
          <EmptyState {...emptyStateProps} />
        }
        { report && this.getReport(report.data) }
      </div>
    );
  }
}

BSReport.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string,
  startPeriod: PropTypes.instanceOf(Date),
  fiscalStartMonth: PropTypes.number,
  currency: PropTypes.oneOf(['usd', 'eur']),
  period: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
};

export default withStyles(styles)(BSReport);

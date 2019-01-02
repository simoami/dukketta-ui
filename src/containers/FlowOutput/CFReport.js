import React from 'react';
import PropTypes from 'prop-types';
import {inject, observer} from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import CircularProgress       from '@material-ui/core/CircularProgress';
import EmptyState             from 'components/EmptyState';
import BrokenReportImage      from 'components/SvgIcons/BrokenReport';
import Report                 from 'components/ReportComponents/Report';
import Group                  from 'components/ReportComponents/Group';
import SectionRow             from 'components/ReportComponents/SectionRow';
import DataRow                from 'components/ReportComponents/DataRow';
import SectionSubtotalRow     from 'components/ReportComponents/SectionSubtotalRow';
import GroupTotalRow          from 'components/ReportComponents/GroupTotalRow';

const styles = () => ({
  root: {
    position: 'relative',
    minHeight: 250
  },
  loading: {
    position: 'absolute',
    top: '45%',
    left: 'calc(50% - 12px)'

  }
});
const mapStateToProps = stores => ({
  report: stores.reportStore.cfReport,
  reportLoading: stores.reportStore.cfReportLoading,
  error: stores.reportStore.error,
  getReport: stores.reportStore.getFlowCFReport
});

@inject(mapStateToProps)
@observer
class CFReport extends React.Component {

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

    this.props.getReport(id, this.props.period, this.props.cat);
  };

  getReport = (report) => {

    const { startPeriod, currency, period } = this.props;
    const { financing = {}, investing = {}, operating = {} } = report;
    const columns = Math.max(
      (financing.total || []).length,
      (investing.total || []).length,
      (operating.total || []).length
    );

    return (
      <Report columns={columns} startPeriod={startPeriod} currency={currency} period={period}>
        <Group>
          <SectionRow title={operating.title} data={operating.total.toJS()} >
            { operating.items.map((row) => {
              return (<DataRow key={row.id} title={row.title} data={row.total.toJS()} />);
            })}
            <SectionSubtotalRow title={operating.totalLabel} data={operating.total.toJS()} />
          </SectionRow>
          <GroupTotalRow title={operating.totalLabel} data={operating.total.toJS()} />
        </Group>
        <Group>
          <SectionRow title={investing.title} data={investing.total.toJS()} >
            { investing.items.map((row) => {
              return (<DataRow key={row.id} title={row.title} data={row.total.toJS()} />);
            })}
            <SectionSubtotalRow title={investing.totalLabel} data={investing.total.toJS()} />
          </SectionRow>
          <GroupTotalRow title={investing.totalLabel} data={investing.total.toJS()} />
        </Group>
        <Group>
          <SectionRow title={financing.title} data={financing.total.toJS()}>
            { financing.items.map((row) => {
              return (<DataRow key={row.id} title={row.title} data={row.total.toJS()} />);
            })}
          </SectionRow>
          <GroupTotalRow title={financing.totalLabel} data={financing.total.toJS()} />
        </Group>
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
        { report && this.getReport(report) }
      </div>
    );
  }
}

CFReport.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string,
  startPeriod: PropTypes.string,
  currency: PropTypes.oneOf(['usd', 'eur']),
  period: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  cat: PropTypes.bool
};

export default withStyles(styles)(CFReport);

import React from 'react';
import PropTypes from 'prop-types';
import {inject, observer} from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import CircularProgress       from '@material-ui/core/CircularProgress';

import Report                 from 'components/ReportComponents/Report';
import Group                  from 'components/ReportComponents/Group';
import SectionRow             from 'components/ReportComponents/SectionRow';
import DataRow                from 'components/ReportComponents/DataRow';
import SectionSubtotalRow     from 'components/ReportComponents/SectionSubtotalRow';
import GroupTotalRow          from 'components/ReportComponents/GroupTotalRow';

const styles = () => ({
  root: {
    position: 'relative',
    minHeight: 300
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
  getReport: stores.reportStore.getFlowCFReport
});

@inject(mapStateToProps)
@observer
class BSReport extends React.Component {

  componentDidMount() {

    this.loadData(this.props.flowId);
  }

  componentDidUpdate(prevProps) {

    if (this.props.flowId !== prevProps.flowId) {
      this.loadData(this.props.flowId);
    }
  }

  loadData = (id) => {

    this.props.getReport(id);
  };

  getReport = (report) => {

    const { startPeriod, currency} = this.props;
    const { financing = {}, investing = {}, operating = {} } = report;
    const columns = Math.max(
      (financing.total || []).length,
      (investing.total || []).length,
      (operating.total || []).length
    );

    return (
      <Report columns={columns} startPeriod={startPeriod} currency={currency}>
        <Group>
          <SectionRow title={financing.title} data={financing.total.toJS()}>
            { financing.items.map((row) => {
              return (<DataRow key={row.id} title={row.title} data={row.total.toJS()} />);
            })}
          </SectionRow>
          <GroupTotalRow title={financing.totalLabel} data={financing.total.toJS()} />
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
          <SectionRow title={operating.title} data={operating.total.toJS()} >
            { operating.items.map((row) => {
              return (<DataRow key={row.id} title={row.title} data={row.total.toJS()} />);
            })}
            <SectionSubtotalRow title={operating.totalLabel} data={operating.total.toJS()} />
          </SectionRow>
          <GroupTotalRow title={operating.totalLabel} data={operating.total.toJS()} />
        </Group>
      </Report>
    );
  };

  render() {

    const { classes, report, reportLoading } = this.props;

    return (
      <div className={classes.root}>
        { reportLoading && <CircularProgress color="inherit" size={24} className={classes.loading} /> }
        { report && this.getReport(report) }
      </div>
    );
  }
}

BSReport.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string,
  startPeriod: PropTypes.string,
  currency: PropTypes.oneOf(['usd', 'eur'])
};

export default withStyles(styles)(BSReport);

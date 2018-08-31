import React from 'react';
import PropTypes from 'prop-types';
import {inject, observer} from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import CircularProgress       from '@material-ui/core/CircularProgress';

import Report                 from './FlowReport/Report';
import Group                  from './FlowReport/Group';
import SectionRow             from './FlowReport/SectionRow';
import DataRow                from './FlowReport/DataRow';
import SectionSubtotalRow     from './FlowReport/SectionSubtotalRow';
import GroupTotalRow          from './FlowReport/GroupTotalRow';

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
  report: stores.reportStore.bsReport,
  bsReportLoading: stores.reportStore.bsReportLoading,
  getFlowBSReport: stores.reportStore.getFlowBSReport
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

    this.props.getFlowBSReport(id);
  };

  getReport = (report) => {

    const currency = 'usd';
    const columns = report.assets.total.length;
    const assets = report.assets;
    const liabilitiesEquity = report.liabilitiesEquity;
    const liabilities = liabilitiesEquity.liabilities;
    const equity = liabilitiesEquity.equity;

    return (
      <Report columns={columns}>
        <Group>
          <SectionRow title={assets.title}>
            { assets.items.map((row) => {
              return (<DataRow key={row.id} title={row.title} data={row.total.toJS()} />);
            })}
          </SectionRow>
          <GroupTotalRow title={assets.totalLabel} data={assets.total.toJS()} currency={currency} />
        </Group>
        <Group>
          <SectionRow title="Liabilities">
            { liabilities.items.map((row) => {
              return (<DataRow key={row.id} title={row.title} data={row.total.toJS()} />);
            })}
            <SectionSubtotalRow title={liabilities.totalLabel} data={liabilities.total.toJS()} currency={currency} />
          </SectionRow>
          <SectionRow title="Owner's Equity">
            { equity.items.map((row) => {
              return (<DataRow key={row.id} title={row.title} data={row.total.toJS()} />);
            })}
            <SectionSubtotalRow title={equity.totalLabel} data={equity.total.toJS()} currency={currency} />
          </SectionRow>
          <GroupTotalRow title={liabilitiesEquity.totalLabel} data={liabilitiesEquity.total.toJS()} currency={currency} />
        </Group>
      </Report>
    );
  };

  render() {

    const { classes, report, bsReportLoading } = this.props;

    return (
      <div className={classes.root}>
        { bsReportLoading && <CircularProgress color="inherit" size={24} className={classes.loading} /> }
        { report && this.getReport(report) }
      </div>
    );
  }
}

BSReport.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string
};

export default withStyles(styles)(BSReport);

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
  report: stores.reportStore.plReport,
  reportLoading: stores.reportStore.plReportLoading,
  error: stores.reportStore.error,
  getReport: stores.reportStore.getFlowPLReport
});

@inject(mapStateToProps)
@observer
class PLReport extends React.Component {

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
    const plAmount = report.pl['pl_amount'];
    const columns = plAmount.total.length;

    return (
      <Report columns={columns} startPeriod={startPeriod} currency={currency} period={period}>
        {/*<Report columns={data.length} startPeriod={startPeriod}>*/}
        {/*<Group>*/}
        {/*<SectionRow title="Revenue">*/}
        {/*<DataRow title="Revenue" data={data} />*/}
        {/*<DataRow title="Other Revenue" data={data} />*/}
        {/*<SectionSubtotalRow title="Total Revenue" data={data} currency={currency}/>*/}
        {/*</SectionRow>*/}
        {/*<SectionRow title="Direct Cost">*/}
        {/*<DataRow title="Cost of revenue" data={data} />*/}
        {/*<DataRow title="Cost of other revenue" data={data} />*/}
        {/*<SectionSubtotalRow title="Cost of Revenue, Total" data={data} currency={currency} />*/}
        {/*</SectionRow>*/}
        {/*<GroupTotalRow title="Gross Profit" data={data} currency={currency} />*/}
        {/*</Group>*/}
        {/*<Group>*/}
        {/*<SectionRow title="Indirect cost">*/}
        {/*<DataRow title="Selling/General/Admin. Expenses, Total" data={data} />*/}
        {/*<DataRow title="Research & Development" data={data} />*/}
        {/*<DataRow title="Depreciation/Amortization" data={data} />*/}
        {/*<DataRow title="Interest Income" data={data} />*/}
        {/*<DataRow title="Interest Expense" data={data} />*/}
        {/*<DataRow title="Unusual Income" data={data} />*/}
        {/*<DataRow title="Unusual Expense" data={data} />*/}
        {/*<DataRow title="Other Operating Income" data={data} />*/}
        {/*<DataRow title="Other Operating Expense" data={data} />*/}
        {/*<SectionSubtotalRow title="Total Indirect Cost" data={data} currency={currency} />*/}
        {/*</SectionRow>*/}
        {/*<GroupTotalRow title="Total Operating Expense" data={data} currency={currency} />*/}
        {/*<GroupTotalRow title="Operating Income" data={data} currency={currency} />*/}
        {/*</Group>*/}
        {/*<Group>*/}
        {/*<SectionRow title="Other Income / Expenses">*/}
        {/*<DataRow title="Interest Income Non-Operating" data={data} />*/}
        {/*<DataRow title="Interest Expense Non-Operating" data={data} />*/}
        {/*<DataRow title="Gain on Sale of Assets" data={data} />*/}
        {/*<DataRow title="Loss on Sale of Assets" data={data} />*/}
        {/*<DataRow title="Other Gain" data={data} />*/}
        {/*<DataRow title="Other Loss" data={data} />*/}
        {/*<SectionSubtotalRow title="Total Other Income / Expenses" data={data} currency={currency} />*/}
        {/*</SectionRow>*/}
        {/*<GroupTotalRow title="Income Before Tax" data={data} currency={currency} />*/}
        {/*</Group>*/}
        {/*<Group>*/}
        {/*<SectionRow title="Taxes" data={data}>*/}
        {/*<SectionSubtotalRow title="Total Taxes" data={data} currency={currency} />*/}
        {/*</SectionRow>*/}
        {/*<GroupTotalRow title="Income After Tax" data={data} currency={currency}/>*/}
        {/*</Group>*/}
        {/*<Group>*/}
        {/*<SectionRow title="Extraordinary Items">*/}
        {/*<DataRow title="Accounting Change" data={data} />*/}
        {/*<DataRow title="Discontinued Operations" data={data} />*/}
        {/*<DataRow title="Extraordinary Item" data={data} />*/}
        {/*<SectionSubtotalRow title="Total Extraordinary Items" data={data} currency={currency} />*/}
        {/*</SectionRow>*/}
        {/*<GroupTotalRow title="Net Income" data={data} currency={currency} />*/}
        {/*</Group>*/}
        {/*<Group>*/}
        {/*<SectionRow title="Dividends" data={data}>*/}
        {/*<SectionSubtotalRow title="Total Dividends" data={data} currency={currency} />*/}
        {/*</SectionRow>*/}
        {/*</Group>*/}
        {/*</Report>*/}
        <Group>
          <SectionRow title={plAmount.title} data={plAmount.total.toJS()}>
          </SectionRow>
          <GroupTotalRow title={report.pl.totalLabel} data={plAmount.total.toJS()} />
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

PLReport.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string,
  startPeriod: PropTypes.string,
  currency: PropTypes.oneOf(['usd', 'eur']),
  period: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  cat: PropTypes.bool
};

export default withStyles(styles)(PLReport);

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
import DataRow             from 'components/ReportComponents/DataRow';
import FlowRow             from 'components/ReportComponents/FlowRow';
import GroupTotalRow          from 'components/ReportComponents/GroupTotalRow';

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
  report: stores.reportStore.plReport,
  reportLoading: stores.reportStore.plReportLoading,
  error: stores.reportStore.error,
  getReport: stores.reportStore.getPLReport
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

    this.props.getReport('flow', id, this.props.period);
  };

  hasNestedCategory = (entry) => {
    return 'items' in entry && !('type' in entry.items[0]);
  };

  getReport = (report) => {

    const { startPeriod, currency, period } = this.props;
    const entries = report.filter(k => k !== 'flows');
    const columns = entries[0].total.length;

    return (
      <Report columns={columns} startPeriod={startPeriod} currency={currency} period={period}>
        {
          entries.map(entry => this.hasNestedCategory(entry) ? (
            <Group key={entry.id}>
              <SectionRow title={entry.title}>
                { entry.items.map(row => (
                  <DataRow key={row.id} title={row.title} data={row.total.toJS()}>
                    { row.items.map(entity => (
                      <DataRow key={entity.id} title={entity.title} data={entity.total.toJS()} indent={1}>
                        { entity.items.map(assembly => (
                          <DataRow key={assembly.id} title={assembly.title} data={assembly.total.toJS()} indent={2}>
                            { assembly.flows.map(flow => (<FlowRow key={flow.id} flow={flow} data={flow.total.toJS()} indent={2} />)) }
                          </DataRow>
                        )) }
                      </DataRow>
                    )) }
                  </DataRow>
                ))}
              </SectionRow>
              <GroupTotalRow title={entry.totalLabel} data={entry.total.toJS()} />
            </Group>
          ) : (
            <Group key={entry.id}>
              <SectionRow title={entry.title} data={entry.total.toJS()}>
                { entry.items.map(entity => (
                  <DataRow key={entity.id} title={entity.title} data={entity.total.toJS()} indent={1}>
                    { entity.items.map(assembly => (
                      <DataRow key={assembly.id} title={assembly.title} data={assembly.total.toJS()} indent={2}>
                        { assembly.flows.map(flow => (<FlowRow key={flow.id} flow={flow} data={flow.total.toJS()} indent={2} />)) }
                      </DataRow>
                    )) }
                  </DataRow>
                )) }
              </SectionRow>
            </Group>
          ))
        }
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

    const noDataProps = {
      header: 'This flow has no profit or loss'
    };

    return (
      <div className={classes.root}>
        { reportLoading && <CircularProgress color="inherit" size={24} className={classes.loading} /> }
        { !reportLoading && error &&
          <EmptyState {...emptyStateProps} />
        }
        { !reportLoading && report && report.length === 0 &&
          <EmptyState {...noDataProps} />
        }
        { !reportLoading && report && report.length > 0 && this.getReport(report) }
      </div>
    );
  }
}

PLReport.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string,
  startPeriod: PropTypes.string,
  currency: PropTypes.oneOf(['usd', 'eur']),
  period: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
};

export default withStyles(styles)(PLReport);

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
import FlowRow                from 'components/ReportComponents/FlowRow';
import SectionSubtotalRow     from 'components/ReportComponents/SectionSubtotalRow';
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

  },
  notMatching: {
    padding: '0 2px',
    boxSizing: 'border-box',
    '& > span': {
      background: 'rgba(255, 0, 0, 0.7)',
      borderRadius: 2,
      display: 'block',
      fontWeight: 500,
      height: '100%'
    }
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
class BSProjectReport extends React.Component {

  componentDidMount() {

    this.loadData(this.props.projectId);
  }

  componentDidUpdate(prevProps) {

    const { projectId: prevProjectId, period: prevPeriod } = prevProps;
    const { projectId, period } = this.props;
    if (projectId !== prevProjectId || period !== prevPeriod) {
      this.loadData(this.props.projectId);
    }
  }

  loadData = (id) => {

    this.props.getReport('project', id, this.props.period);
  };

  hasNestedCategory = (entry) => {
    return 'items' in entry && entry.items.length > 0 && !('type' in entry.items[0]);
  };

  cellChecks = (i) => {

    const { classes, report } = this.props;
    const assets = report[0];
    const liabilitiesEquity = report[1];
    return assets.total[i] === liabilitiesEquity.total[i] ? '' : classes.notMatching;
  };

  getReport = (report) => {

    const { startPeriod, currency, period } = this.props;
    // const entries = report.filter(k => k !== 'flows');
    // const columns = entries[0].total.length;

    const assets = report[0];
    const liabilitiesEquity = report[1];
    const liabilities = liabilitiesEquity.items[0];
    const equity = liabilitiesEquity.items[1];
    const columns = Math.max(
      (liabilitiesEquity.total || []).length,
      (liabilities.total || []).length,
      (equity.total || []).length
    );

    return (
      <Report columns={columns} startPeriod={startPeriod} currency={currency} period={period}>
        <Group>
          <SectionRow title={assets.title}>
            {assets.items.map(row => (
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
          <GroupTotalRow title={assets.totalLabel} data={assets.total.toJS()} />
        </Group>
        <Group>
          <SectionRow title={liabilities.title}>
            {liabilities.items.map(row => (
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
            <SectionSubtotalRow title={liabilities.totalLabel} data={liabilities.total.toJS()} />
          </SectionRow>
          <SectionRow title={equity.title}>
            {equity.items.map(row => (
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
            <SectionSubtotalRow title={equity.totalLabel} data={equity.total.toJS()} />
          </SectionRow>
          <GroupTotalRow title={liabilitiesEquity.totalLabel} data={liabilitiesEquity.total.toJS()} cellClass={this.cellChecks} />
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

BSProjectReport.propTypes = {
  classes: PropTypes.object.isRequired,
  projectId: PropTypes.string,
  startPeriod: PropTypes.string,
  currency: PropTypes.oneOf(['usd', 'eur']),
  period: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
};

export default withStyles(styles)(BSProjectReport);

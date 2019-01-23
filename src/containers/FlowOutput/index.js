import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';
import { inject, observer }   from 'mobx-react';

// Components
import Grid                   from '@material-ui/core/Grid';
import Divider                from '@material-ui/core/Divider';
import Toolbar                from '@material-ui/core/Toolbar';
import Chip                   from '@material-ui/core/Chip';
import Card                   from '@material-ui/core/Card';
import PeriodButton           from 'components/PeriodButton';
import ErrorBoundary          from 'components/ErrorBoundary';
import PLReport               from './PLReport';
import PLReportCat            from './PLReportCat';
import CFReport               from './CFReport';
import CFReportCat            from './CFReportCat';
import BSReport               from './BSReport';
import BSReportCat            from './BSReportCat';

function TabContainer({ classes, children }) {
  return (
    <div className={classes.content}>
      {children}
    </div>
  );
}

TabContainer.propTypes = {
  children: PropTypes.node.isRequired
};

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2
    //backgroundColor: theme.palette.common.white
    // maxWidth: 700,
  }),
  content: {
    padding: theme.spacing.unit * 3
  },
  toolbar: {
    padding: `0 ${theme.spacing.unit}px`,
    marginBottom: theme.spacing.unit,
    borderBottom: `1px solid ${theme.standards.colors.gray[200]}`
  },
  toolbarIcon: {
    border: 0,
    '&:not(:last-child)': {
      marginRight: theme.spacing.unit
    }
  },
  reportToggle: {
    border: 0,
    '&:not(:last-child)': {
      marginRight: theme.spacing.unit
    }
  },
  reportView: {
    // maxWidth: 768,
    margin: 'auto'
  }
});

const WrappedTabContainer = withStyles(styles)(TabContainer);

const mapStateToProps = stores => ({
  project: stores.entityStore.item && stores.entityStore.item.project
});

@inject(mapStateToProps)
@observer
class FlowOutput extends React.Component {

  state = {
    tab: 0,
    period: 'yearly'
  };

  componentDidMount() {

    this.loadData(this.props.flowId);
  }

  componentDidUpdate(prevProps) {

    if (this.props.flowId !== prevProps.flowId) {
      this.loadData(this.props.flowId);
    }
  }

  loadData = (/*id*/) => {

    // this.props.flowOutputStore.getByFlowId(id);
  };

  onTabChange = tab => () => {
    this.setState({ tab });
  };

  onSetPeriod = period => {
    this.setState({ period });
  };

  render() {

    const { classes, project } = this.props;
    const { tab, period } = this.state;
    const currency = project && project.currency;
    const flowId = this.props.flowId;
    const startPeriod = project && project.startPeriod || '';
    const startYear = startPeriod ? parseInt(startPeriod.split('-')[0], 10) : 0;


    return (
      <React.Fragment>
        <div className={classes.root}>
          <Grid container>
            <Grid item xs>

              <Card className={classes.reportView}>
                <Toolbar disableGutters className={classes.toolbar}>
                  <Chip
                    label="Profit & Loss"
                    variant={ tab === 0 ? 'default' : 'outlined'}
                    color={ tab === 0 ? 'primary' : 'default'}
                    className={classes.reportToggle}
                    onClick={this.onTabChange(0)} />
                  <Chip
                    label="P&L Categorized"
                    variant={ tab === 3 ? 'default' : 'outlined'}
                    color={ tab === 3 ? 'primary' : 'default'}
                    className={classes.reportToggle}
                    onClick={this.onTabChange(3)} />
                  <Chip
                    label="Cash Flows"
                    variant={ tab === 1 ? 'default' : 'outlined'}
                    color={ tab === 1 ? 'primary' : 'default'}
                    className={classes.reportToggle}
                    onClick={this.onTabChange(1)} />
                  <Chip
                    label="CF Categorized"
                    variant={ tab === 4 ? 'default' : 'outlined'}
                    color={ tab === 4 ? 'primary' : 'default'}
                    className={classes.reportToggle}
                    onClick={this.onTabChange(4)} />
                  <Chip
                    label="Balance Sheet"
                    variant={ tab === 2 ? 'default' : 'outlined'}
                    color={ tab === 2 ? 'primary' : 'default'}
                    className={classes.reportToggle}
                    onClick={this.onTabChange(2)} />
                  <Chip
                    label="BS Categorized"
                    variant={ tab === 5 ? 'default' : 'outlined'}
                    color={ tab === 5 ? 'primary' : 'default'}
                    className={classes.reportToggle}
                    onClick={this.onTabChange(5)} />
                  <div style={{flex: 1}}/>
                  <PeriodButton className={classes.toolbarIcon} onSet={this.onSetPeriod} value={period} years={10} startYear={startYear} />
                </Toolbar>

                <ErrorBoundary>
                  {tab === 0 &&
                  <WrappedTabContainer>
                    <PLReport flowId={flowId} startPeriod={startPeriod} currency={currency} period={period} />
                  </WrappedTabContainer>
                  }
                  {tab === 1 &&
                  <WrappedTabContainer>
                    <CFReport flowId={flowId} startPeriod={startPeriod} currency={currency} period={period} />
                  </WrappedTabContainer>
                  }
                  {tab === 2 &&
                  <WrappedTabContainer>
                    <BSReport flowId={flowId} startPeriod={startPeriod} currency={currency} period={period} />
                  </WrappedTabContainer>
                  }
                  {tab === 3 &&
                  <WrappedTabContainer>
                    <PLReportCat flowId={flowId} startPeriod={startPeriod} currency={currency} period={period} />
                  </WrappedTabContainer>
                  }
                  {tab === 4 &&
                  <WrappedTabContainer>
                    <CFReportCat flowId={flowId} startPeriod={startPeriod} currency={currency} period={period} />
                  </WrappedTabContainer>
                  }
                  {tab === 5 &&
                  <WrappedTabContainer>
                    <BSReportCat flowId={flowId} startPeriod={startPeriod} currency={currency} period={period} />
                  </WrappedTabContainer>
                  }
                </ErrorBoundary>
              </Card>

            </Grid>
          </Grid>
        </div>
        <Divider/>
      </React.Fragment>
    );
  }
}

FlowOutput.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(FlowOutput);


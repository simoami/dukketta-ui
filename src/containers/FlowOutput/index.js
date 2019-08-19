import React from 'react';
import PropTypes from 'prop-types';
import { parseDate } from 'core/helpers/common';
import { withStyles } from '@material-ui/core/styles';
import { inject, observer } from 'mobx-react';

// Components
import Grid from '@material-ui/core/Grid';
import Divider from '@material-ui/core/Divider';
import Toolbar from '@material-ui/core/Toolbar';
import Chip from '@material-ui/core/Chip';
import Card from '@material-ui/core/Card';
import PeriodButton from 'components/PeriodButton';
import ErrorBoundary from 'components/ErrorBoundary';
import PLReport from './PLReport';
import CFReport from './CFReport';
import BSReport from './BSReport';

function TabContainer({ classes, children }) {
  return <div className={classes.content}>{children}</div>;
}

TabContainer.propTypes = {
  children: PropTypes.node.isRequired
};

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(2)
    //backgroundColor: theme.palette.common.white
    // maxWidth: 700,
  }),
  content: {
    padding: theme.spacing(3),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  toolbar: {
    padding: theme.spacing(0, 1),
    marginBottom: theme.spacing(1),
    borderBottom: `1px solid ${theme.standards.colors.gray[200]}`
  },
  toolbarIcon: {
    border: 0,
    '&:not(:last-child)': {
      marginRight: theme.spacing(1)
    }
  },
  reportToggle: {
    border: 0,
    '&:not(:last-child)': {
      marginRight: theme.spacing(1)
    }
  },
  reportView: {
    // maxWidth: 768,
    margin: 'auto'
  }
});

const WrappedTabContainer = withStyles(styles)(TabContainer);

const mapStateToProps = stores => ({
  flow: stores.flowStore.item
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
    const { classes, flow } = this.props;
    const { tab, period } = this.state;
    const project = flow && flow.project;
    const currency = project && project.currency;
    const flowId = this.props.flowId;
    let startPeriod =
      (project && project.startPeriod && parseDate(project.startPeriod)) ||
      new Date();
    if (flow && flow.startPeriod > 0) {
      startPeriod.setMonth(startPeriod.getMonth() + flow.startPeriod);
    }
    const fiscalStartMonth = (project && project.fiscalStartMonth) || 1;
    const startYear = startPeriod.getFullYear();

    return (
      <React.Fragment>
        <div className={classes.root}>
          <Grid container>
            <Grid item xs>
              <Card className={classes.reportView}>
                <Toolbar disableGutters className={classes.toolbar}>
                  <Chip
                    label="Profit & Loss"
                    variant={tab === 0 ? 'default' : 'outlined'}
                    color={tab === 0 ? 'primary' : 'default'}
                    className={classes.reportToggle}
                    onClick={this.onTabChange(0)}
                  />
                  <Chip
                    label="Cash Flows"
                    variant={tab === 1 ? 'default' : 'outlined'}
                    color={tab === 1 ? 'primary' : 'default'}
                    className={classes.reportToggle}
                    onClick={this.onTabChange(1)}
                  />
                  <Chip
                    label="Balance Sheet"
                    variant={tab === 2 ? 'default' : 'outlined'}
                    color={tab === 2 ? 'primary' : 'default'}
                    className={classes.reportToggle}
                    onClick={this.onTabChange(2)}
                  />
                  <div style={{ flex: 1 }} />
                  <PeriodButton
                    className={classes.toolbarIcon}
                    onSet={this.onSetPeriod}
                    value={period}
                    years={10}
                    startYear={startYear}
                  />
                </Toolbar>

                <ErrorBoundary>
                  {tab === 0 && (
                    <WrappedTabContainer>
                      <PLReport
                        flowId={flowId}
                        startPeriod={startPeriod}
                        fiscalStartMonth={fiscalStartMonth}
                        currency={currency}
                        period={period}
                      />
                    </WrappedTabContainer>
                  )}
                  {tab === 1 && (
                    <WrappedTabContainer>
                      <CFReport
                        flowId={flowId}
                        startPeriod={startPeriod}
                        fiscalStartMonth={fiscalStartMonth}
                        currency={currency}
                        period={period}
                      />
                    </WrappedTabContainer>
                  )}
                  {tab === 2 && (
                    <WrappedTabContainer>
                      <BSReport
                        flowId={flowId}
                        startPeriod={startPeriod}
                        fiscalStartMonth={fiscalStartMonth}
                        currency={currency}
                        period={period}
                      />
                    </WrappedTabContainer>
                  )}
                </ErrorBoundary>
              </Card>
            </Grid>
          </Grid>
        </div>
        <Divider />
      </React.Fragment>
    );
  }
}

FlowOutput.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(FlowOutput);

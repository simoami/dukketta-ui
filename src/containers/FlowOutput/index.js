import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';
import { inject, observer }   from 'mobx-react';

// Components
import Grid                   from '@material-ui/core/Grid';
import Tabs                   from '@material-ui/core/Tabs';
import Tab                    from '@material-ui/core/Tab';
import Typography             from '@material-ui/core/Typography';
import Divider                from '@material-ui/core/Divider';

import PLReport from './PLReport';
import CFReport from './CFReport';
import BSReport from './BSReport';

function TabContainer({ classes, children }) {
  return (
    <div className={classes.content}>
      <Typography component="div">
        {children}
      </Typography>
    </div>
  );
}

TabContainer.propTypes = {
  children: PropTypes.node.isRequired
};

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
    backgroundColor: theme.palette.common.white
    // maxWidth: 700,
  }),
  content: {
    padding: theme.spacing.unit * 3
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
    tab: 0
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

  handleChange = (event, tab) => {
    this.setState({ tab });
  };

  render() {

    const { classes, project } = this.props;
    const { tab } = this.state;
    const currency = project && project.currency;
    const startPeriod = project && project.startPeriod;
    const flowId = this.props.flowId;

    return (
      <React.Fragment>
        <div className={classes.root}>
          <Grid container>
            <Grid item xs>
              <Tabs
                value={this.state.tab}
                onChange={this.handleChange}
                indicatorColor="primary"
                textColor="primary"
                centered
              >
                <Tab label="Profit & Loss" />
                <Tab label="Statement of Cash Flows" />
                <Tab label="Balance Sheet" />
              </Tabs>

              {tab === 0 &&
              <WrappedTabContainer>
                <PLReport flowId={flowId} startPeriod={startPeriod} currency={currency} />
              </WrappedTabContainer>
              }
              {tab === 1 &&
              <WrappedTabContainer>
                <CFReport flowId={flowId} startPeriod={startPeriod} currency={currency} />
              </WrappedTabContainer>
              }
              {tab === 2 &&
              <WrappedTabContainer>
                <BSReport flowId={flowId} startPeriod={startPeriod} currency={currency} />
              </WrappedTabContainer>
              }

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


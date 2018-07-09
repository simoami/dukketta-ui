import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

// Components
import Grid                   from '@material-ui/core/Grid';
import Tabs                   from '@material-ui/core/Tabs';
import Tab                    from '@material-ui/core/Tab';
import Typography             from '@material-ui/core/Typography';
import Divider                from '@material-ui/core/Divider';

import Report                 from './FlowReport/Report';
import Group                 from './FlowReport/Group';
import SectionRow             from './FlowReport/SectionRow';
import DataRow                from './FlowReport/DataRow';
import SectionSubtotalRow     from './FlowReport/SectionSubtotalRow';
import GroupTotalRow          from './FlowReport/GroupTotalRow';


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

class FlowOutput extends React.PureComponent {

  state = {
    value: 0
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

  handleChange = (event, value) => {
    this.setState({ value });
  };

  render() {

    const { classes } = this.props;
    const { value } = this.state;

    const data = [0, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320];

    return (
      <React.Fragment>
        <div className={classes.root}>
          <Grid container>
            <Grid item xs>
              <Tabs
                value={this.state.value}
                onChange={this.handleChange}
                indicatorColor="primary"
                textColor="primary"
                centered
              >
                <Tab label="Profit & Loss" />
                <Tab label="Cash Flow" />
                <Tab label="Balance Sheet" />
              </Tabs>

              {value === 0 &&
              <WrappedTabContainer>
                <Report columns={data.length}>
                  <Group>
                    <SectionRow title="Indirect">
                      <DataRow title="SG&A" data={data} />
                    </SectionRow>
                    <GroupTotalRow title="Total Indirect Costs" data={data}/>
                  </Group>
                </Report>
              </WrappedTabContainer>
              }
              {value === 1 &&
              <WrappedTabContainer>
                <Report columns={data.length}>
                  <Group>
                    <SectionRow title="Operating / Indirect">
                      <DataRow title="SG&A" data={data} />
                    </SectionRow>
                    <GroupTotalRow title="Total Cash" data={data}/>
                  </Group>
                </Report>
              </WrappedTabContainer>
              }
              {value === 2 &&
              <WrappedTabContainer>
                <Report columns={data.length}>
                  <Group>
                    <SectionRow title="Assets">
                      <DataRow title="Cash" data={data} description={"This is a description"} />
                      <DataRow title="Prepaid Expenses" data={data} />
                    </SectionRow>
                    <GroupTotalRow title="Total Assets" data={data}/>
                  </Group>
                  <Group>
                    <SectionRow title="Liabilities">
                      <DataRow title="Accrued Expenses" data={data} />
                      <DataRow title="Payables" data={data} />
                      <SectionSubtotalRow title="Total Liabilities" data={data} />
                    </SectionRow>
                    <SectionRow title="Owner's Equity">
                      <DataRow title="Retained Earnings" data={data} />
                    </SectionRow>
                    <GroupTotalRow title="Liabilities & Equity Total" data={data}/>
                  </Group>
                </Report>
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


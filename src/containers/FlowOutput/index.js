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

    const data = [0, 120, 140, 160, 180, 200, 220, 240, 260, 280];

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
                    <SectionRow title="Revenue">
                      <DataRow title="Revenue" data={data} />
                      <DataRow title="Other Revenue" data={data} />
                      <SectionSubtotalRow title="Total Revenue" data={data} />
                    </SectionRow>
                    <SectionRow title="Direct Cost">
                      <DataRow title="Cost of revenue" data={data} />
                      <DataRow title="Cost of other revenue" data={data} />
                      <SectionSubtotalRow title="Cost of Revenue, Total" data={data} />
                    </SectionRow>
                    <GroupTotalRow title="Gross Profit" data={data}/>
                  </Group>
                  <Group>
                    <SectionRow title="Indirect cost">
                      <DataRow title="Selling/General/Admin. Expenses, Total" data={data} />
                      <DataRow title="Research & Development" data={data} />
                      <DataRow title="Depreciation/Amortization" data={data} />
                      <DataRow title="Interest Income" data={data} />
                      <DataRow title="Interest Expense" data={data} />
                      <DataRow title="Unusual Income" data={data} />
                      <DataRow title="Unusual Expense" data={data} />
                      <DataRow title="Other Operating Income" data={data} />
                      <DataRow title="Other Operating Expense" data={data} />
                      <SectionSubtotalRow title="Total Indirect Cost" data={data} />
                    </SectionRow>
                    <GroupTotalRow title="Total Operating Expense" data={data}/>
                    <GroupTotalRow title="Operating Income" data={data}/>
                  </Group>
                  <Group>
                    <SectionRow title="Other Income / Expenses">
                      <DataRow title="Interest Income Non-Operating" data={data} />
                      <DataRow title="Interest Expense Non-Operating" data={data} />
                      <DataRow title="Gain on Sale of Assets" data={data} />
                      <DataRow title="Loss on Sale of Assets" data={data} />
                      <DataRow title="Other Gain" data={data} />
                      <DataRow title="Other Loss" data={data} />
                      <SectionSubtotalRow title="Total Other Income / Expenses" data={data} />
                    </SectionRow>
                    <GroupTotalRow title="Income Before Tax" data={data}/>
                  </Group>
                  <Group>
                    <SectionRow title="Taxes" data={data}>
                      <SectionSubtotalRow title="Total Taxes" data={data} />
                    </SectionRow>
                    <GroupTotalRow title="Income After Tax" data={data}/>
                  </Group>
                  <Group>
                    <SectionRow title="Extraordinary Items">
                      <DataRow title="Accounting Change" data={data} />
                      <DataRow title="Discontinued Operations" data={data} />
                      <DataRow title="Extraordinary Item" data={data} />
                      <SectionSubtotalRow title="Total Extraordinary Items" data={data} />
                    </SectionRow>
                    <GroupTotalRow title="Net Income" data={data}/>
                  </Group>
                  <Group>
                    <SectionRow title="Dividends" data={data}>
                      <SectionSubtotalRow title="Total Dividends" data={data} />
                    </SectionRow>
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
                      <SectionSubtotalRow title="Total Equity" data={data} />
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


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

import Report                 from 'components/ReportComponents/Report';
import Group                  from 'components/ReportComponents/Group';
import SectionRow             from 'components/ReportComponents/SectionRow';
import DataRow                from 'components/ReportComponents/DataRow';
import SectionSubtotalRow     from 'components/ReportComponents/SectionSubtotalRow';
import GroupTotalRow          from 'components/ReportComponents/GroupTotalRow';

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
    const data = [0, 120, 140, 160, 180, 200, 220, 240, 260, 280];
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
                <Tab label="Cash Flow" />
                <Tab label="Balance Sheet" />
              </Tabs>

              {tab === 0 &&
              <WrappedTabContainer>
                <Report columns={data.length} startPeriod={startPeriod}>
                  <Group>
                    <SectionRow title="Revenue">
                      <DataRow title="Revenue" data={data} />
                      <DataRow title="Other Revenue" data={data} />
                      <SectionSubtotalRow title="Total Revenue" data={data} currency={currency}/>
                    </SectionRow>
                    <SectionRow title="Direct Cost">
                      <DataRow title="Cost of revenue" data={data} />
                      <DataRow title="Cost of other revenue" data={data} />
                      <SectionSubtotalRow title="Cost of Revenue, Total" data={data} currency={currency} />
                    </SectionRow>
                    <GroupTotalRow title="Gross Profit" data={data} currency={currency} />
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
                      <SectionSubtotalRow title="Total Indirect Cost" data={data} currency={currency} />
                    </SectionRow>
                    <GroupTotalRow title="Total Operating Expense" data={data} currency={currency} />
                    <GroupTotalRow title="Operating Income" data={data} currency={currency} />
                  </Group>
                  <Group>
                    <SectionRow title="Other Income / Expenses">
                      <DataRow title="Interest Income Non-Operating" data={data} />
                      <DataRow title="Interest Expense Non-Operating" data={data} />
                      <DataRow title="Gain on Sale of Assets" data={data} />
                      <DataRow title="Loss on Sale of Assets" data={data} />
                      <DataRow title="Other Gain" data={data} />
                      <DataRow title="Other Loss" data={data} />
                      <SectionSubtotalRow title="Total Other Income / Expenses" data={data} currency={currency} />
                    </SectionRow>
                    <GroupTotalRow title="Income Before Tax" data={data} currency={currency} />
                  </Group>
                  <Group>
                    <SectionRow title="Taxes" data={data}>
                      <SectionSubtotalRow title="Total Taxes" data={data} currency={currency} />
                    </SectionRow>
                    <GroupTotalRow title="Income After Tax" data={data} currency={currency}/>
                  </Group>
                  <Group>
                    <SectionRow title="Extraordinary Items">
                      <DataRow title="Accounting Change" data={data} />
                      <DataRow title="Discontinued Operations" data={data} />
                      <DataRow title="Extraordinary Item" data={data} />
                      <SectionSubtotalRow title="Total Extraordinary Items" data={data} currency={currency} />
                    </SectionRow>
                    <GroupTotalRow title="Net Income" data={data} currency={currency} />
                  </Group>
                  <Group>
                    <SectionRow title="Dividends" data={data}>
                      <SectionSubtotalRow title="Total Dividends" data={data} currency={currency} />
                    </SectionRow>
                  </Group>
                </Report>
              </WrappedTabContainer>
              }
              {tab === 1 &&
              <WrappedTabContainer>
                <Report columns={data.length} startPeriod={startPeriod}>
                  <Group>
                    <SectionRow title="Operating / Indirect">
                      <DataRow title="SG&A" data={data} />
                    </SectionRow>
                    <GroupTotalRow title="Total Cash" data={data} currency={currency} />
                  </Group>
                </Report>
              </WrappedTabContainer>
              }
              {tab === 2 &&
              <WrappedTabContainer>
                <BSReport flowId={flowId} />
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


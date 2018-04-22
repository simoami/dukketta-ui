import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from 'material-ui/styles';

// Components
import { CircularProgress }             from 'material-ui/Progress';
import { FormattedMessage, injectIntl } from 'react-intl';
import Fade                             from 'material-ui/transitions/Fade';
import Divider                          from 'material-ui/Divider';
import Menu, { MenuItem }               from 'material-ui/Menu';
import Grid                             from 'material-ui/Grid';
import Button                           from 'material-ui/Button';
import IconButton                       from 'material-ui/IconButton';
import MoreVertIcon                     from 'material-ui-icons/MoreVert';
import Table, { TableColumn }           from './components/Table';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2
  }),
  actionBar: {
    marginTop: theme.spacing.unit
  },
  nameCellLabel: {
    flex: 1
  },
  nameCellOptions: {
    width: theme.spacing.unit * 4,
    marginRight: -theme.spacing.unit * 3/2
  }
});


const mapStateToProps = stores => ({
  item: stores.flowStore.viewModel,
  viewStore: stores.viewStore,
  flowStore: stores.flowStore,
  updating: stores.flowStore.updating,
  error: stores.flowStore.error
});

@inject(mapStateToProps)
@observer
class FlowPricing extends React.Component {

  state = {
    viewType: 'monthly'
  };
  
  cellRenderer = (params) => {
    return params.value ? this.props.intl.formatNumber(params.value, { format: 'decimal'}) : '-';
  };

  nameCellRenderer = (params) => {
    return (
      <React.Fragment>
        <div className={this.props.classes.nameCellLabel}>
        { params.value }
        </div>

        <IconButton
          aria-label="Options"
          aria-haspopup="true"
          className={this.props.classes.nameCellOptions}
          onClick={this.onShowPricingMenu(params)}
        ><MoreVertIcon viewBox="-2 -2 28 28"/></IconButton>
      </React.Fragment>
    )
  };

  onShowPricingMenu = (/*params*/) => event => {

    // this.props.flowStore.setActive(null);
    this.props.viewStore.toggleFlowPricingContextMenu(event.currentTarget);
  };

  generateRowValues = () => {
    console.log('generate row values...');
    this.props.viewStore.toggleFlowPricingContextMenu();
  };

  clearRowValues = () => {
    console.log('clear values...');
    this.props.viewStore.toggleFlowPricingContextMenu();
  };

  render() {

    const { viewType } = this.state;

    const { classes, item, updating } = this.props;

    const year = Array.apply(null, new Array(12)).map(Number.prototype.valueOf,0);
    const cashValues = [0,120,0,0,0,0,0,0,0,0,0,0].concat(year);
    const recognitionValues = [0,0,120,0,0,0,0,0,0,0,0,0].concat(year);
    const invoiceValues = [120,0,0,0,0,0,0,0,0,0,0,0].concat(year);

    const rowData = [
      { name: 'Cash'},
      { name: 'Recognition'},
      { name: 'Invoice'}
    ];
    cashValues.forEach((v, index) => {
      rowData[0][`m${index+1}`] = v;
    });
    recognitionValues.forEach((v, index) => {
      rowData[1][`m${index+1}`] = v;
    });
    invoiceValues.forEach((v, index) => {
      rowData[2][`m${index+1}`] = v;
    });

    return (
      <div className={classes.root}>
        <Grid container spacing={24}>

          <Grid item xs={12}>
            [{viewType}]
            <Table
              // binding to array properties
              rowData={rowData}
              rowHeight={40}
              headerHeight={26}
            >
              <TableColumn field="name" headerName=" " width={140} pinned suppressSelection cellRenderer={this.nameCellRenderer} />
              <TableColumn field="m1" headerName="M1" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
              <TableColumn field="m2" headerName="M2" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
              <TableColumn field="m3" headerName="M3" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
              <TableColumn field="m4" headerName="M4" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
              <TableColumn field="m5" headerName="M5" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
              <TableColumn field="m6" headerName="M6" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
              <TableColumn field="m7" headerName="M7" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
              <TableColumn field="m8" headerName="M8" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
              <TableColumn field="m9" headerName="M9" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
              <TableColumn field="m10" headerName="M10" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
              <TableColumn field="m11" headerName="M11" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
              <TableColumn field="m12" headerName="M12" width={70} align="center" cellRenderer={this.cellRenderer} editable cellEditor="numeric" />
            </Table>

          </Grid>

          <Grid item xs={12} className={classes.actionBar}>
            <Button color="primary" onClick={this.onReset} className={classes.button} disabled={!item.isDirty}>
              <FormattedMessage id="common.actions.reset" />
            </Button>
            <Button variant="raised" color="primary" onClick={this.onSave} className={classes.button} disabled={!item.isDirty}>
              {!updating ? <FormattedMessage id="common.actions.save" /> : <CircularProgress size={24} className={classes.buttonProgress} />}
            </Button>
            {/*<Button color="primary" onClick={this.onSave} className={classes.button} disabled={!item.isDirty}>*/}
            {/*{!updating ? (<FormattedMessage id="common.actions.saveContinue" defaultMessage="Save & Continue" />) : <CircularProgress size={24} className={classes.buttonProgress} />}*/}
            {/*</Button>*/}
          </Grid>

        </Grid>

        <Menu
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: 8 }}
          transition={Fade}
          anchorEl={this.props.viewStore.flowPricingContextMenuEl}
          open={this.props.viewStore.isFlowPricingContextMenuShown}
          onClose={this.props.viewStore.toggleFlowPricingContextMenu}
        >
          <MenuItem onClick={this.generateRowValues}>Generate values...</MenuItem>
          <Divider/>
          <MenuItem onClick={this.clearRowValues}>Clear row</MenuItem>
        </Menu>

      </div>
    );
  }

}

FlowPricing.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string
};

export default withStyles(styles)(injectIntl(FlowPricing));

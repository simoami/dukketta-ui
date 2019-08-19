import React from 'react';
import PropTypes from 'prop-types';
import { inject, observer } from 'mobx-react';
import { compose } from 'recompose';
import { FormattedMessage, FormattedNumber } from 'react-intl';
import { lighten } from '@material-ui/core/styles/colorManipulator';
import green from '@material-ui/core/colors/green';
import { withStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button/Button';
import CircularProgress from '@material-ui/core/CircularProgress/CircularProgress';
import withMobileDialog from '@material-ui/core/withMobileDialog';
import Menu from '@material-ui/core/Menu/Menu';
import Fade from '@material-ui/core/Fade/Fade';
import MenuItem from '@material-ui/core/MenuItem/MenuItem';
import Divider from '@material-ui/core/Divider/Divider';
import Dialog from '@material-ui/core/Dialog/Dialog';
import DialogTitle from '@material-ui/core/DialogTitle/DialogTitle';
import DialogContent from '@material-ui/core/DialogContent/DialogContent';
import DialogActions from '@material-ui/core/DialogActions/DialogActions';
import Typography from '@material-ui/core/Typography/Typography';
import Tooltip from '@material-ui/core/Tooltip/Tooltip';
import AddCircleOutlineIcon from '@material-ui/icons/AddCircleOutline';
import RemoveCircleOutlineIcon from '@material-ui/icons/RemoveCircleOutline';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import WarningIcon from '@material-ui/icons/Warning';
import Table, { TableColumn } from 'components/Table';
import red from '@material-ui/core/colors/red';

const baseColor = green[400];

const styles = theme => ({
  cellClass: {
    fontSize: '90%',
    fontWeight: theme.typography.fontWeightRegular,
    '& .table-cell-value': {
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  },
  percentIndicator: {
    position: 'absolute',
    left: 'calc(50% - 15px)',
    width: 30,
    height: 4,
    bottom: '14%',
    background: theme.palette.common.white
  },
  cellActions: {
    position: 'absolute',
    right: 0
  },
  cellActionIcon: {
    width: 20,
    height: 20
  },
  instructions: {
    marginBottom: theme.spacing(2)
  },
  totalCell: {
    fontSize: '90%',
    fontWeight: theme.typography.fontWeightRegular,
    color: theme.palette.text.secondary
  },
  totalIcon: {
    position: 'absolute',
    top: 1,
    right: 0
  },
  checkIcon: {
    color: theme.palette.success.dark,
    background: 'white',
    marginLeft: theme.spacing(1 / 2),
    borderRadius: '50%',
    width: 12,
    height: 12
  },
  warningIcon: {
    color: red[500],
    marginLeft: theme.spacing(1 / 2),
    borderRadius: '50%',
    width: 12,
    height: 12
  }
});

const mapStateToProps = stores => ({
  flowSeasonalityStore: stores.flowSeasonalityStore,
  flow: stores.flowStore.item,
  notificationStore: stores.notificationStore,
  data: stores.flowSeasonalityStore.viewModel,
  totalYears: stores.flowSeasonalityStore.totalYears,
  updating: stores.flowSeasonalityStore.updating,
  viewStore: stores.viewStore,
  selectedItem: stores.viewStore.selected
});

@inject(mapStateToProps)
@observer
class Seasonality extends React.Component {
  rows = [];

  componentDidMount() {
    this.loadData(this.props.flowId);
  }

  componentDidUpdate(prevProps) {
    if (this.props.flowId !== prevProps.flowId) {
      this.loadData(this.props.flowId);
    }
  }

  componentWillUnmount() {
    this.props.data.reset();
  }

  loadData = id => {
    this.props.flowSeasonalityStore.getByFlowId(id);
  };

  rowGetter = i => {
    return this.rows[i];
  };

  generateRows = () => {
    const { seasonality } = this.props.data;
    const { totalYears } = this.props;
    const rows = [];

    for (let y = 0; y < totalYears; y++) {
      const year = y + 1;
      const isLastYear = year === totalYears;
      const row = {
        key: 'label',
        name: isLastYear ? `Years ${year}+` : `Year ${year}`,
        isLastYear
      };
      for (let p = 0; p < 12; p++) {
        const period = p + 1;
        row[`p${period}`] = seasonality[p + y * 12]; // scale up to percent rendering / editing
      }
      rows.push(row);
    }
    this.rows = rows;
    return rows;
  };

  getColumns() {
    const { classes } = this.props;

    const columns = [];

    columns.push(
      <TableColumn
        key="name"
        headerName="SEASONALITY"
        width={160}
        cellRenderer={this.nameCellRenderer}
        pinned
        suppressSelection
      />
    );
    for (let i = 0; i < 12; i++) {
      const period = i + 1;
      const key = `p${period}`;
      const name = `M${period}`;
      const component = React.createElement(TableColumn, {
        key,
        headerName: name,
        width: 60,
        align: 'center',
        cellClass: classes.cellClass,
        cellRenderer: this.cellRenderer,
        editable: this.checkCellEditable
      });
      columns.push(component);
    }
    columns.push(
      <TableColumn
        key="total"
        headerName="Total"
        width={80}
        pinned="right"
        align="center"
        cellRenderer={this.totalRenderer}
        getRowMetaData={this.getSeasonalityTotal}
      />
    );
    return columns;
  }

  nameCellRenderer = params => {
    return <React.Fragment>{params.value}</React.Fragment>;
  };

  onAddRow = () => {
    const { flowSeasonalityStore } = this.props;
    flowSeasonalityStore.addRow();
  };

  onRemoveRow = rowIdx => () => {
    const { flowSeasonalityStore } = this.props;
    flowSeasonalityStore.deleteRow(rowIdx);
  };

  cellRenderer = params => {
    const { classes } = this.props;
    const neutralValue = 0.1;
    // scale value to approach full color on small values
    let value = Math.sqrt(params.value);
    value = neutralValue + (1 - neutralValue) * value;

    return params.value ? (
      <div>
        <FormattedNumber format="percent" value={params.value / 100} />
        <div
          className={classes.percentIndicator}
          style={{ background: lighten(baseColor, 1 - value) }}
        />
      </div>
    ) : (
      '--'
    );
  };

  totalRenderer = params => {
    const {
      dependentValues: { rowIdx, total = 0 }
    } = params;

    const { classes, flowSeasonalityStore } = this.props;
    const value = total ? (
      <FormattedNumber format="percent" value={total / 100} />
    ) : (
      '--'
    );
    let showWarning = false;
    let showValid = false;
    let message = '';

    if (total === 0) {
      showWarning = false;
      showValid = false;
    } else if (!flowSeasonalityStore.isYearValid(rowIdx + 1)) {
      // ah the float type
      showWarning = true;
      message = 'Monthly values should sum up to 100%';
    } else {
      showValid = true;
      message = ' Monthly values sum up to 100%';
    }
    const id = `flow-seasonality-total-${rowIdx}`;
    return (
      <div className={classes.totalCell}>
        {value}
        <Tooltip id={id} title={message} placement="top-end">
          <div className={classes.totalIcon}>
            {showValid && <CheckCircleIcon className={classes.checkIcon} />}
            {showWarning && <WarningIcon className={classes.warningIcon} />}
          </div>
        </Tooltip>
      </div>
    );
  };

  getSeasonalityTotal = (rowData, column, rowIdx) => {
    const total = this.props.flowSeasonalityStore.getTotalByRow(rowIdx);
    return { column, total, rowIdx };
  };

  checkCellEditable = (col, rowData) => {
    return col.key !== 'label' && rowData.key !== 'total';
  };

  onRowUpdated = ({ rowIdx, cellKey, updated }) => {
    const { data } = this.props;
    const dataIndex = cellKey.substr(1) - 1 + rowIdx * 12;
    let value = Math.min(100, Math.max(0, parseFloat(updated) || 0)); // "or zero" prevents NaN from spreading to viewModel and breaking totals
    //value = Math.round(value * 1000000) / 1000000;
    const oldValue = parseFloat(data.seasonality[dataIndex]) || 0;
    if (value !== oldValue) {
      const seasonalityCopy = data.seasonality.toJSON();
      seasonalityCopy[dataIndex] = value;
      data.seasonality = seasonalityCopy;
    }
  };

  getCellActions = (column, rowData, rowIdx) => {
    const { classes, data } = this.props;
    const years = Math.ceil(data.seasonality.length / 12);
    const maxYears = 5;
    const actions = [];
    if (column.key === 'name') {
      actions.push({
        icon: <MoreVertIcon className={classes.cellActionIcon} />,
        callback: this.onShowOptionsMenu(rowIdx)
      });
      // allow remove if more than one row
      if (years > 1) {
        actions.push({
          icon: <RemoveCircleOutlineIcon className={classes.cellActionIcon} />,
          callback: this.onRemoveRow(rowIdx)
        });
      }
      if (rowData.isLastYear && years < maxYears) {
        actions.push({
          icon: <AddCircleOutlineIcon className={classes.cellActionIcon} />,
          callback: this.onAddRow
        });
      }
    }
    return actions;
  };

  onShowOptionsMenu = rowIdx => event => {
    this.props.viewStore.setSelected({ rowIdx });
    this.props.viewStore.toggleSeasonalityOptionsContextMenu(
      event.currentTarget
    );
  };

  onFillEqually = () => {
    const {
      selectedItem: { rowIdx },
      flowSeasonalityStore,
      viewStore
    } = this.props;
    flowSeasonalityStore.fillEqually(rowIdx);
    viewStore.toggleSeasonalityOptionsContextMenu();
  };

  onFillZerosEqually = () => {
    const {
      selectedItem: { rowIdx },
      flowSeasonalityStore,
      viewStore
    } = this.props;
    flowSeasonalityStore.fillZerosEqually(rowIdx);
    viewStore.toggleSeasonalityOptionsContextMenu();
  };

  onClearRowValues = () => {
    const {
      selectedItem: { rowIdx },
      flowSeasonalityStore,
      viewStore
    } = this.props;
    flowSeasonalityStore.clearValues(rowIdx);
    viewStore.toggleSeasonalityOptionsContextMenu();
  };

  onSave = () => {
    const {
      data,
      flowId,
      flowSeasonalityStore,
      notificationStore
    } = this.props;
    if (!data.isDirty) {
      return;
    }
    if (!flowSeasonalityStore.isValid()) {
      notificationStore.warning(
        'Rows should sum up to 100% before you can save'
      );
      return;
    }
    data.submit();
    flowSeasonalityStore.updateByFlowId(flowId, data.model);
  };

  onReset = () => {
    this.props.data.reset();
  };

  onClose = () => {
    this.props.onClose();
  };

  render() {
    const {
      classes,
      data,
      open,
      fullScreen,
      updating,
      totalYears
    } = this.props;

    const isDirty = data.isDirty;

    if (totalYears) {
      this.generateRows();
    }

    return (
      <Dialog
        open={!!open}
        fullScreen={fullScreen}
        maxWidth="lg"
        onClose={this.onClose}
        aria-labelledby="seasonality-edit-dialog"
      >
        <DialogTitle>Seasonality</DialogTitle>
        <DialogContent>
          <Typography variant="body1" className={classes.instructions}>
            Configure the monthly seasonality for up to 5 years. Each row must
            sum up to 100%. The last year applies to subsequent years.
          </Typography>

          <Table
            rowGetter={this.rowGetter}
            rowCount={totalYears}
            rowHeight={40}
            headerHeight={26}
            enableCellSelect={true}
            onRowUpdated={this.onRowUpdated}
            getCellActions={this.getCellActions}
          >
            {this.getColumns()}
          </Table>
        </DialogContent>
        <DialogActions>
          <Button color="primary" onClick={this.onClose}>
            <FormattedMessage id="common.actions.close" />
          </Button>
          <Button
            color="primary"
            onClick={this.onReset}
            className={classes.button}
            disabled={!isDirty}
          >
            <FormattedMessage id="common.actions.reset" />
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={this.onSave}
            className={classes.button}
            disabled={!isDirty}
          >
            {!updating ? (
              <FormattedMessage id="common.actions.save" />
            ) : (
              <CircularProgress
                color="inherit"
                size={24}
                className={classes.buttonProgress}
              />
            )}
          </Button>
        </DialogActions>

        <Menu
          MenuListProps={{ disablePadding: true, dense: true }}
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: -4 }}
          TransitionComponent={Fade}
          anchorEl={this.props.viewStore.seasonalityOptionsContextMenuShownEl}
          open={this.props.viewStore.isSeasonalityOptionsContextMenuShown}
          onClose={this.props.viewStore.toggleSeasonalityOptionsContextMenu}
        >
          <MenuItem onClick={this.onFillEqually}>
            Fill all periods equally
          </MenuItem>
          <MenuItem onClick={this.onFillZerosEqually}>
            Fill empty periods equally
          </MenuItem>
          <Divider />
          <MenuItem onClick={this.onClearRowValues}>Clear values</MenuItem>
        </Menu>
      </Dialog>
    );
  }
}

Seasonality.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string,
  open: PropTypes.bool,
  onClose: PropTypes.func.isRequired
};

export default compose(
  withStyles(styles),
  withMobileDialog()
)(Seasonality);

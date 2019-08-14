import React from 'react';
import PropTypes from 'prop-types';
import { inject, observer } from 'mobx-react';
import { withStyles } from '@material-ui/core/styles';
import classnames from 'classnames';
import update from 'immutability-helper';
import { sumList, getZeroArray } from 'core/helpers/common';

// Components
import { FormattedMessage, FormattedNumber } from 'react-intl';
import Typography from '@material-ui/core/Typography';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import Menu from '@material-ui/core/Menu/Menu';
import Fade from '@material-ui/core/Fade/Fade';
import MenuItem from '@material-ui/core/MenuItem/MenuItem';
import Divider from '@material-ui/core/Divider/Divider';
import Tooltip from '@material-ui/core/Tooltip/Tooltip';
import ArrowIcon from '@material-ui/icons/PlayArrow';
// import CheckCircleIcon        from '@material-ui/icons/CheckCircle';
// import WarningIcon            from '@material-ui/icons/Warning';
import { red } from '@material-ui/core/colors';
import HelpIcon from 'components/HelpIcon';
import Table, { TableColumn } from 'components/Table';
import AutofillPricingDialog from '../AutofillPricingDialog';

const styles = theme => ({
  totalCell: {
    paddingRight: theme.spacing(5 / 2),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end'
  },
  totalIcon: {
    position: 'absolute',
    right: 0,
    width: 16,
    height: 16
  },
  checkIcon: {
    color: theme.palette.success.dark,
    background: 'white',
    marginLeft: theme.spacing(1 / 2),
    borderRadius: '50%'
  },
  warningIcon: {
    color: red[500],
    marginLeft: theme.spacing(1 / 2),
    borderRadius: '50%'
  },
  headerYear: {
    color: theme.palette.common.white,
    display: 'inline-block',
    background: theme.standards.colors.gray[500],
    padding: theme.spacing(0, 1),
    borderRadius: '2px 0 0 2px',
    lineHeight: 1.875
  },
  headerMonth: {
    display: 'inline-block',
    background: theme.palette.common.white,
    borderColor: theme.standards.colors.gray[200],
    borderStyle: 'solid',
    borderWidth: '1px 1px 1px 0',
    padding: theme.spacing(0, 1),
    borderRadius: '0 2px 2px 0',
    lineHeight: 1.7
  },
  tableToolbar: {
    background: theme.standards.colors.gray[200]
  },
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
  yearHeader: {
    justifyContent: 'flex-end'
  },
  yearTwisty: {
    borderRadius: 2,
    paddingLeft: theme.spacing(1),
    lineHeight: 1.875,
    textTransform: 'uppercase',
    display: 'flex',
    alignItems: 'center',
    '& svg': {
      width: 16,
      height: 16
    },
    '&:hover, &.active': {
      background: theme.standards.colors.gray[500],
      color: theme.palette.common.white,
      '& svg': {
        fill: theme.palette.common.white
      }
    }
  },
  cellActionIcon: {
    width: 20,
    height: 20
  }
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  flowPricingStore: stores.flowPricingStore
});

@inject(mapStateToProps)
@observer
class PricingTable extends React.Component {
  rows = [];

  pricingKeys = {
    0: 'cash',
    1: 'recognition',
    2: 'invoice'
  };

  getColumns() {
    const columns = [];
    const {
      classes,
      values: { pricing }
    } = this.props;

    columns.push(
      <TableColumn
        key="name"
        headerName=" "
        width={140}
        headerClass={classes.yearHeader}
        pinned
        cellRenderer={this.nameCellRenderer}
        headerRenderer={this.yearsHeaderRenderer}
        suppressSelection
      />
    );
    {
      (pricing.cash || []).forEach((v, index) => {
        const key = `m${index + 1}`;
        const name = `M${index + 1}`;
        columns.push(
          <TableColumn
            key={key}
            headerName={name}
            width={100}
            align="center"
            cellClass={classes.cellClass}
            cellRenderer={this.cellRenderer}
            headerRenderer={this.periodHeaderRenderer}
            editable
            editor="numeric"
          />
        );
      });
    }
    columns.push(
      <TableColumn
        key="total"
        headerName="Total"
        width={120}
        pinned="right"
        align="center"
        cellRenderer={this.totalRenderer}
        getRowMetaData={this.getRowTotal}
      />
    );
    return columns;
  }

  getRowTotal = (rowData, column, rowIdx) => {
    const {
      values: { pricing }
    } = this.props;
    const key = this.pricingKeys[rowIdx];
    let total = sumList(pricing[key]);
    return { column, total, key, rowIdx };
  };

  rowGetter = i => {
    return this.rows[i];
  };

  getRowCount = () => {
    const {
      values: { pricing }
    } = this.props;
    if (Object.keys(pricing).length === 0) {
      return 0;
    }
    return Object.keys(this.pricingKeys).length;
  };

  generateRows = () => {
    const {
      values: { pricing }
    } = this.props;
    const builderFn = (arr, v, index) => {
      arr[`m${index + 1}`] = v;
      return arr;
    };
    this.rows = [
      pricing.cash.reduce(builderFn, { key: 'cash', name: 'Cash' }),
      pricing.recognition.reduce(builderFn, {
        key: 'recognition',
        name: 'Recognition'
      }),
      pricing.invoice.reduce(builderFn, { key: 'invoice', name: 'Invoice' })
    ];
    return this.rows;
  };

  cellRenderer = params => {
    const value =
      params.value !== 0 ? (
        <FormattedNumber format="decimal" value={params.value} />
      ) : (
        '--'
      );
    return <Typography variant="body2">{value}</Typography>;
  };

  periodHeaderRenderer = (column, index) => {
    const { classes } = this.props;
    const year = Math.ceil((index + 1) / 12);
    const month = (index % 12) + 1;
    const monthLabel = `P${month}`;
    const yearLabel = `Y${year}`;
    return month === 1 ? (
      <span>
        <span className={classes.headerYear}>{yearLabel}</span>
        <span className={classes.headerMonth}>{monthLabel}</span>
      </span>
    ) : (
      <span>{monthLabel}</span>
    );
  };

  yearsHeaderRenderer = () => {
    const {
      classes,
      values: { pricing },
      viewStore: { isFlowPricingYearsMenuShown },
      flowPricingStore
    } = this.props;
    const years = flowPricingStore.getYears(pricing);
    const description = <FormattedMessage id="flows.pricing.timespan.label" />;
    return (
      <Tooltip
        classes={{ popper: classes.tooltip }}
        id="tooltip-flow-pricing-years-label"
        placement="top"
        title={description}
      >
        <div
          className={classnames({
            [classes.yearTwisty]: true,
            active: isFlowPricingYearsMenuShown
          })}
          onClick={this.onShowYearsMenu}
        >
          <FormattedMessage
            id="flows.pricing.years.unit"
            values={{ count: years }}
          />
          <ArrowIcon viewBox="-4 -4 32 32" />
        </div>
      </Tooltip>
    );
  };

  nameCellRenderer = params => {
    const { rowData } = params.dependentValues;
    const id = `flows.pricing.${rowData.key}.outflow.description`;
    const key = `tooltip-flow-pricing-${rowData.key}`;
    return (
      <Typography variant="body1">
        {params.value}
        <HelpIcon
          key={key}
          placement="right"
          text={<FormattedMessage id={id} />}
        />
      </Typography>
    );
  };

  totalRenderer = params => {
    const { classes } = this.props;
    // const unitPrice = parseFloat(flowPricingStore.cashTotal) || 0;
    // const { total, key } = params.dependentValues;
    const { total } = params.dependentValues;
    const value = total ? (
      <FormattedNumber format="decimal" value={total} />
    ) : (
      '--'
    );
    // let showWarning = false;
    // let showValid = false;
    // let message = '';
    // const diff = total - unitPrice;
    // if (Math.abs(diff) > 0.000000001) {
    //   showWarning = true;
    //   message = `Total should sum up to the Cash total of ${unitPrice}`;
    // } else if (key !== 'cash' && unitPrice > 0) {
    //   showValid = true;
    //   message = 'Total matches the Cash row';
    // }
    // const id = `flow-pricing-total-${key}`;
    return (
      <div className={classes.totalCell}>
        <Typography variant="body2">{value}</Typography>
        {/*{ showValid &&*/}
        {/*<Tooltip id={id} title={message} placement="top-end"><CheckCircleIcon className={classnames(classes.totalIcon,classes.checkIcon)}/></Tooltip>*/}
        {/*}*/}
        {/*{ showWarning &&*/}
        {/*<Tooltip id={id} title={message} placement="top-end"><WarningIcon className={classnames(classes.totalIcon,classes.warningIcon)}/></Tooltip>*/}
        {/*}*/}
      </div>
    );
  };

  isValidNumber(value) {
    return !isNaN(value) && value !== Infinity;
  }

  getCellActions = (column, rowData, rowIdx) => {
    const { classes } = this.props;
    if (column.key === 'name') {
      return [
        {
          icon: <MoreVertIcon className={classes.cellActionIcon} />,
          callback: this.onShowPricingMenu(rowIdx)
        }
      ];
    }
  };

  onShowPricingMenu = rowIdx => event => {
    const key = this.pricingKeys[rowIdx];
    this.props.viewStore.setSelected({ key, rowIdx });
    this.props.viewStore.toggleFlowPricingContextMenu(event.currentTarget);
  };

  onShowYearsMenu = event => {
    this.props.viewStore.toggleFlowPricingYearsMenu(event.currentTarget);
  };

  onShowAutofill = () => {
    this.props.viewStore.toggleAutofillPricingDialog();
  };

  onSelectYear = years => () => {
    const {
      values: { pricing },
      viewStore,
      flowPricingStore,
      setFieldValue
    } = this.props;
    viewStore.toggleFlowPricingYearsMenu();
    setFieldValue('pricing', flowPricingStore.applyLength(pricing, years));
  };

  onPricingUpdated = ({ rowIdx, cellKey, updated }) => {
    const { values, setFieldValue, onRowUpdated } = this.props;
    const dataIndex = cellKey.substr(1) - 1;
    const key = this.pricingKeys[rowIdx]; // map row index to pricing key (cash, recognition, invoice
    const oldValue = parseFloat(values.pricing[key][dataIndex]) || 0;
    let value = parseFloat(updated) || 0; // "or zero" prevents NaN from spreading to viewModel and breaking totals
    // round the value to 2 decimal digits
    value = Math.round(value * 100) / 100;

    if (this.isValidNumber(value) && value !== oldValue) {
      const pricing = update(values.pricing, {
        [key]: {
          [dataIndex]: { $set: value }
        }
      });
      setFieldValue('pricing', pricing);
      onRowUpdated && onRowUpdated({ pricing }, key, dataIndex);
    }
  };

  onApplyPricingSchedule = schedule => {
    const {
      values,
      viewStore,
      flowPricingStore,
      setFieldValue,
      onRowUpdated
    } = this.props;
    const key = viewStore.selected.key;
    const pricing = update(values.pricing, {
      [key]: { $set: schedule }
    });

    setFieldValue('pricing', flowPricingStore.adjustLength(pricing));
    onRowUpdated && onRowUpdated({ pricing }, key, 0);
  };

  onClearRowValues = () => {
    const { values, viewStore, setFieldValue, onRowUpdated } = this.props;
    const key = viewStore.selected.key;
    const pricing = update(values.pricing, {
      [key]: { $set: getZeroArray(values.pricing[key].length) }
    });
    setFieldValue('pricing', pricing);
    onRowUpdated && onRowUpdated({ pricing }, key, 0);
    viewStore.toggleFlowPricingContextMenu();
  };

  render() {
    const {
      values: { pricing },
      viewStore
    } = this.props;
    const unitPrice = sumList(pricing.cash);
    const rowCount = this.getRowCount();

    if (rowCount) {
      this.generateRows();
    }

    return (
      <React.Fragment>
        <Table
          // binding to array properties
          rowGetter={this.rowGetter}
          rowCount={rowCount}
          rowHeight={64}
          headerHeight={26}
          enableCellSelect={true}
          onRowUpdated={this.onPricingUpdated}
          getCellActions={this.getCellActions}
        >
          {this.getColumns()}
        </Table>

        <Menu
          MenuListProps={{ disablePadding: true, dense: true }}
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: -4 }}
          TransitionComponent={Fade}
          anchorEl={viewStore.flowPricingContextMenuEl}
          open={viewStore.isFlowPricingContextMenuShown}
          onClose={viewStore.toggleFlowPricingContextMenu}
        >
          <MenuItem onClick={this.onShowAutofill}>Auto-fill...</MenuItem>
          <Divider />
          <MenuItem onClick={this.onClearRowValues}>Clear values</MenuItem>
        </Menu>

        <Menu
          MenuListProps={{ disablePadding: true, dense: true }}
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: -4 }}
          TransitionComponent={Fade}
          anchorEl={viewStore.flowPricingYearsMenuEl}
          open={viewStore.isFlowPricingYearsMenuShown}
          onClose={viewStore.toggleFlowPricingYearsMenu}
          PaperProps={{
            style: {
              maxHeight: 48 * 5,
              width: 90
            }
          }}
        >
          <MenuItem key={1} onClick={this.onSelectYear(1)}>
            <FormattedMessage
              id="flows.pricing.years.unit"
              values={{ count: 1 }}
            />
          </MenuItem>
          <MenuItem key={2} onClick={this.onSelectYear(2)}>
            <FormattedMessage
              id="flows.pricing.years.unit"
              values={{ count: 2 }}
            />
          </MenuItem>
          <MenuItem key={5} onClick={this.onSelectYear(5)}>
            <FormattedMessage
              id="flows.pricing.years.unit"
              values={{ count: 5 }}
            />
          </MenuItem>
          <MenuItem key={10} onClick={this.onSelectYear(10)}>
            <FormattedMessage
              id="flows.pricing.years.unit"
              values={{ count: 10 }}
            />
          </MenuItem>
          <MenuItem key={15} onClick={this.onSelectYear(15)}>
            <FormattedMessage
              id="flows.pricing.years.unit"
              values={{ count: 15 }}
            />
          </MenuItem>
          <MenuItem key={20} onClick={this.onSelectYear(20)}>
            <FormattedMessage
              id="flows.pricing.years.unit"
              values={{ count: 20 }}
            />
          </MenuItem>
          <MenuItem key={25} onClick={this.onSelectYear(25)}>
            <FormattedMessage
              id="flows.pricing.years.unit"
              values={{ count: 25 }}
            />
          </MenuItem>
          <MenuItem key={30} onClick={this.onSelectYear(30)}>
            <FormattedMessage
              id="flows.pricing.years.unit"
              values={{ count: 30 }}
            />
          </MenuItem>
        </Menu>

        <AutofillPricingDialog
          open={viewStore.isAutofillPricingDialogShown}
          totalAmount={unitPrice || 0}
          onClose={viewStore.toggleAutofillPricingDialog}
          onConfirm={this.onApplyPricingSchedule}
        />
      </React.Fragment>
    );
  }
}

PricingTable.propTypes = {
  classes: PropTypes.object.isRequired,
  values: PropTypes.shape({
    pricing: PropTypes.shape({
      cash: PropTypes.arrayOf(PropTypes.number).isRequired,
      recognition: PropTypes.arrayOf(PropTypes.number).isRequired,
      invoice: PropTypes.arrayOf(PropTypes.number).isRequired
    })
  }),
  preserveGrowth: PropTypes.bool.isRequired,
  onRowUpdated: PropTypes.func,
  setFieldValue: PropTypes.func
};

export default withStyles(styles)(PricingTable);

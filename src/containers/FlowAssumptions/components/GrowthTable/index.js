import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import update from 'immutability-helper';
import { getZeroArray } from 'core/helpers/common';

// Components
import { FormattedNumber }    from 'react-intl';
import Table, { TableColumn } from 'components/Table';
import Typography             from '@material-ui/core/Typography';
import ArrowUpIcon            from '@material-ui/icons/ArrowDropUp';
import ArrowDownIcon          from '@material-ui/icons/ArrowDropDown';
import MoreVertIcon           from '@material-ui/icons/MoreVert';
import Menu                   from '@material-ui/core/Menu/Menu';
import Fade                   from '@material-ui/core/Fade/Fade';
import MenuItem               from '@material-ui/core/MenuItem/MenuItem';
import Divider                from '@material-ui/core/Divider/Divider';
import AutofillGrowthDialog   from '../AutofillGrowthDialog/index';

const RE_UNSAFE_EXPRESSION = /[^0-9./*\-+()%\s]/;
const RE_EXPRESSION = /^[0-9./*\-+()%\s]+$/;

const styles = theme => ({
  headerYear: {
    color: theme.palette.common.white,
    display: 'inline-block',
    background: theme.standards.colors.gray[500],
    padding: `0 ${theme.spacing.unit}px`,
    borderRadius: '2px 0 0 2px',
    lineHeight: 1.875
  },
  headerMonth: {
    display: 'inline-block',
    background: theme.palette.common.white,
    padding: `0 ${theme.spacing.unit}px`,
    borderRadius: '0 2px 2px 0',
    lineHeight: 1.7
  },
  growthValue: {
    '& svg': {
      width: 8,
      height: 8,
      marginRight: theme.spacing.unit / 2,
      '&.up': {
        color: 'mediumseagreen'
      },
      '&.down': {
        color: theme.standards.colors.natural.lightRed
      }
    }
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
  percentContainer: {
    position: 'absolute',
    left: 0,
    right: 0
  },
  percentValue: {
    display: 'inline-block',
    minWidth: 50,
    paddingLeft: theme.spacing.unit / 4,
    paddingRight: theme.spacing.unit / 4,
    textAlign: 'center',
    borderRadius: 2,
    lineHeight: 1.5,
    background: theme.standards.colors.gray[100],
    color: '#666'
  },
  cellActionIcon: {
    width: 20,
    height: 20
  }
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  selectedItem: stores.viewStore.selected,
  flowForecastingStore: stores.flowForecastingStore
});

@inject(mapStateToProps)
@observer
class Growth extends React.Component {

  growthRows = [];

  growthKeys = {
    0: 'price',
    1: 'quantity'
  };

  getColumns() {

    const columns = [];
    const { classes, values, viewType } = this.props;
    const startPeriod = values.project && values.project.startPeriod || '';
    const startYear = startPeriod ? parseInt(startPeriod.split('-')[0], 10) : 0;

    columns.push(<TableColumn key="name"
      headerName=" "
      width={140}
      pinned
      cellRenderer={this.nameRenderer}
      suppressSelection />);

    // const zeroArray = flowForecastingStore.getZeroArray(Math.max(forecasting.price.length, forecasting.quantity.length, 10));
    const zeroArray = getZeroArray((values.project && values.project.forecastYears) || 1);

    zeroArray.forEach((v, index) => {
      const key = `p${index + 1}`;
      const yearlyName = startYear > 0 ? startYear + index : `Y${index + 1}`;
      const name = viewType === 'monthly' ? `M${index + 1}` : yearlyName;
      const component = React.createElement(TableColumn, {
        key,
        headerName: name,
        width: 100,
        align: 'center',
        cellClass: classes.cellClass,
        cellRenderer: this.cellRenderer,
        headerRenderer: this.periodHeaderRenderer,
        editable: this.checkCellEditable
      });
      columns.push(component);
    });
    return columns;
  }

  rowGetter = (i) => {
    return this.growthRows[i];
  };

  getRowCount = () => {
    const { values: { forecast } } = this.props;
    if (!Object.keys(forecast).length) {
      return 0;
    }
    return 2;
  };

  generateRows = () => {
    const { values: { forecast } } = this.props;
    const rows = [
      { key: 'price', name: 'Price'},
      { key: 'quantity', name: 'Quantity'}
    ];
    forecast.price.forEach((v, index) => {

      const price = v || 0;
      rows[0][`data${index+1}`] = {
        price
      };
      rows[0][`p${index+1}`] = price;
    });
    forecast.quantity.forEach((v, index) => {

      const quantity = v || 0;
      rows[1][`data${index+1}`] = {
        quantity
      };
      rows[1][`p${index+1}`] = quantity;
    });
    this.growthRows = rows;
    return rows;
  };

  nameRenderer = (params) => {
    return <Typography variant="body1">{params.value}</Typography>;
  };

  cellRenderer = (params) => {

    const { classes } = this.props;
    const value =  <FormattedNumber format="decimal" value={params.value} />;
    // Determine growth
    const { column: { colIdx }, rowData } = params.dependentValues;
    const isFirst = colIdx === 1;
    const previousValue = rowData[`p${colIdx - 1}`];
    const formattedGrowth = isFirst ? '--' : this.renderGrowth(params.value, previousValue);

    return (
      <div className={classes.growthValue}>
        <Typography variant="body2" color={isFirst && rowData.key === 'price' ? 'textSecondary' : 'textPrimary'}>{ value }</Typography>
        { !isFirst && <div className={classes.percentContainer}><Typography variant="overline" className={classes.percentValue}>{ formattedGrowth }</Typography></div> }
      </div>
    );
  };

  renderGrowth = (currentValue, previousValue) => {

    const { type, value } = this.props.flowForecastingStore.getGrowthChange(currentValue, previousValue);
    const format = type === 'percent' ? 'percent' : 'decimal';

    const valueSign = value > 0 ? '+' : '';

    const growthIcon = currentValue > previousValue ?
      <ArrowUpIcon className="up" viewBox="7 6 10 10"/> :
      currentValue < previousValue ?
        <ArrowDownIcon className="down" viewBox="7 7 10 10"/> :
        null;

    return <React.Fragment>
      {growthIcon}{valueSign}<FormattedNumber format={format} value={value} />
    </React.Fragment>;
  };

  periodHeaderRenderer = (column, index) => {

    const { classes, viewType } = this.props;
    if (viewType === 'yearly') {
      return <span>{column.headerName}</span>
    }
    const year = Math.ceil((index + 1) / 12);
    const month = (index % 12) + 1;
    const monthLabel = `P${month}`;
    const yearLabel = `Y${year}`;
    return month === 1 ?
      (<span>
        <span className={classes.headerYear}>{yearLabel}</span>
        <span className={classes.headerMonth}>{monthLabel}</span>
      </span>) :
      <span>{monthLabel}</span>;
  };

  onRowUpdated = ({ rowIdx, cellKey, updated }) => {

    const { values: { forecast } } = this.props;
    const dataIndex = cellKey.substr(1) - 1;
    const growthKey = this.growthKeys[rowIdx]; // map row index to forecasting key (cash, recognition, invoice
    const rowValues = forecast[growthKey]; // copy existing row data
    // if (growthKey === 'price') {
    //   // first price value inherits from the pricing cash total
    //   rowValues[0] = cashTotal;
    // }
    const type = 'flat';
    const oldValue = parseFloat(rowValues[dataIndex]) || 0;
    const priorPeriodValue = parseFloat(rowValues[dataIndex - 1]) || 0;
    const evaluatedValue = this.isValidExpression(updated) ? this.evaluateExpression(updated, priorPeriodValue) : updated;
    // "or zero" prevents NaN from spreading to viewModel and breaking totals
    let value = Math.max(0, parseFloat(evaluatedValue));
    // round to 2 decimal digits
    value = Math.round(value * 100) / 100;
    if (this.isValidNumber(value) && value !== oldValue && typeof this.props.onRowUpdated === 'function') {
      this.props.onRowUpdated({ value, type, priorPeriodValue }, growthKey, dataIndex);
    }
  };

  checkCellEditable = (col, rowData) => {
    return !(col.key === 'p1' && rowData.key === 'price');
  };

  isValidNumber(value) {
    return !isNaN(value) && value !== Infinity;
  }

  isValidExpression(value) {

    return RE_EXPRESSION.test(value) && !RE_UNSAFE_EXPRESSION.test(value);
  }

  evaluateExpression(value, oldValue) {
    const parsedExpression = String(value).replace(/[+\-0-9.]+%/g, (v) => {
      const percent = parseFloat(v);
      return (100 + percent) * oldValue / 100;
    });
    return eval(parsedExpression);
  }

  getCellActions = (column, rowData, rowIdx) => {

    const { classes } = this.props;
    if (column.key === 'name') {

      return [
        {
          icon: (<MoreVertIcon className={classes.cellActionIcon}/>),
          callback: this.onShowGrowthMenu(rowIdx)
        }
      ];
    }
  };

  onShowGrowthMenu = rowIdx => event => {

    const { viewStore } = this.props;
    viewStore.setSelected({ rowIdx });
    viewStore.toggleFlowGrowthContextMenu(event.currentTarget);
  };

  onShowAutofill = () => {

    const { viewStore } = this.props;
    viewStore.toggleAutofillGrowthDialog();
    viewStore.toggleFlowGrowthContextMenu();
  };

  onApplyGrowth = (schedule) => {
    const { values, viewStore, flowForecastingStore, setFieldValue } = this.props;

    const key = viewStore.selected.key;
    flowForecastingStore.setGrowthValues(key, schedule);
    const forecast = update(
      values.forecast,
      {
        [key]: { $set: schedule }
      }
    );
    setFieldValue('forecast', flowForecastingStore.adjustLength(forecast));
  };

  onClearRowValues = () => {
    const { values, selectedItem: { rowIdx }, viewStore, setFieldValue } = this.props;
    const key = rowIdx === 0 ? 'price' : 'quantity';
    const forecast = update(
      values.forecast,
      {
        [key]: { $set: getZeroArray(values.forecast[key].length) }
      }
    );
    setFieldValue('forecast', forecast);
    viewStore.toggleFlowGrowthContextMenu();
  };

  render() {

    const rowCount = this.getRowCount();

    if (rowCount) {
      this.generateRows();
    }

    return (
      <React.Fragment>
        <Table
          rowGetter={this.rowGetter}
          rowCount={rowCount}
          rowHeight={64}
          headerHeight={26}
          enableCellSelect={true}
          onRowUpdated={this.onRowUpdated}
          getCellActions={this.getCellActions}
        >
          { this.getColumns() }
        </Table>

        <Menu
          MenuListProps={{ disablePadding: true, dense: true }}
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'right', vertical: -4 }}
          TransitionComponent={Fade}
          anchorEl={this.props.viewStore.flowGrowthContextMenuEl}
          open={this.props.viewStore.isFlowGrowthContextMenuShown}
          onClose={this.props.viewStore.toggleFlowGrowthContextMenu}
        >
          <MenuItem onClick={this.onShowAutofill}>Auto-fill...</MenuItem>
          <Divider/>
          <MenuItem onClick={this.onClearRowValues}>Clear values</MenuItem>
        </Menu>

        <AutofillGrowthDialog
          open={this.props.viewStore.isAutofillGrowthDialogShown}
          onClose={this.props.viewStore.toggleAutofillGrowthDialog}
          onConfirm={this.onApplyGrowth}
        />

      </React.Fragment>
    );
  }
}

Growth.propTypes = {
  classes: PropTypes.object.isRequired,
  values: PropTypes.shape({
    project: PropTypes.object.isRequired,
    forecast: PropTypes.shape({
      price: PropTypes.arrayOf(PropTypes.number).isRequired,
      quantity: PropTypes.arrayOf(PropTypes.number).isRequired
    })
  }),
  viewType: PropTypes.string.isRequired,
  preserveGrowth: PropTypes.bool.isRequired,
  onRowUpdated: PropTypes.func,
  setFieldValue: PropTypes.func
};

export default withStyles(styles)(Growth);

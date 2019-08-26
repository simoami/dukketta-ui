import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'recompose';
import { inject, Observer } from 'mobx-react';
import { makeStyles } from '@material-ui/styles';
import update from 'immutability-helper';
import { getZeroArray, getPeriodLabel, parseDate } from 'core/helpers/common';

// Components
import { FormattedNumber } from 'react-intl';
import Table, { TableColumn } from 'components/Table';
import Typography from '@material-ui/core/Typography';
import ArrowUpIcon from '@material-ui/icons/ArrowDropUp';
import ArrowDownIcon from '@material-ui/icons/ArrowDropDown';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import Menu from '@material-ui/core/Menu/Menu';
import Fade from '@material-ui/core/Fade/Fade';
import MenuItem from '@material-ui/core/MenuItem/MenuItem';
import Divider from '@material-ui/core/Divider/Divider';
import AutofillGrowthDialog from '../AutofillGrowthDialog/index';

const RE_UNSAFE_EXPRESSION = /[^0-9./*\-+()%\s]/;
const RE_EXPRESSION = /^[0-9./*\-+()%\s]+$/;

const useStyles = makeStyles(theme => ({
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
    padding: theme.spacing(0, 1),
    borderRadius: '0 2px 2px 0',
    lineHeight: 1.7
  },
  growthValue: {
    '& svg': {
      width: 8,
      height: 8,
      marginRight: theme.spacing(1 / 2),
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
    paddingLeft: theme.spacing(1 / 4),
    paddingRight: theme.spacing(1 / 4),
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
}));

const GrowthTable = ({
  rowsToDisplay,
  values,
  selectedItem,
  viewType,
  onRowUpdated,
  setFieldValue,
  viewStore,
  flowForecastingStore
}) => {
  const classes = useStyles();
  let growthRows = [];

  const getColumns = () => {
    const columns = [];
    // const startYear = startPeriod ? parseInt(startPeriod.split('-')[0], 10) : 0;
    let startPeriod =
      (values.project &&
        values.project.startPeriod &&
        parseDate(values.project.startPeriod)) ||
      new Date();
    if (values.startPeriod > 0) {
      startPeriod.setMonth(startPeriod.getMonth() + values.startPeriod);
    }
    const fiscalStartMonth =
      (values.project && values.project.fiscalStartMonth) || 1;

    columns.push(
      <TableColumn
        key="name"
        headerName=" "
        width={140}
        pinned
        cellRenderer={nameRenderer}
        suppressSelection
      />
    );

    // const zeroArray = flowForecastingStore.getZeroArray(Math.max(forecasting.price.length, forecasting.quantity.length, 10));
    const zeroArray = getZeroArray(
      (values.project && values.project.forecastYears) || 1
    );
    const date = startPeriod ? parseDate(startPeriod) : '';

    zeroArray.forEach((v, index) => {
      const key = `p${index + 1}`;
      const label = getPeriodLabel(viewType, date, index, fiscalStartMonth);
      const component = React.createElement(TableColumn, {
        key,
        headerName: label,
        width: 100,
        align: 'center',
        cellClass: classes.cellClass,
        cellRenderer: cellRenderer,
        editable: checkCellEditable
      });
      columns.push(component);
    });
    return columns;
  };

  const rowGetter = i => {
    return growthRows[i];
  };

  const getRowCount = () => rowsToDisplay.length;

  const generateRows = () => {
    const { forecast } = values;
    growthRows = rowsToDisplay.map(r => {
      let row = Object.assign({}, r);
      forecast[row.key].forEach((v, index) => {
        row[`data${index + 1}`] = {
          [row.key]: v || 0
        };
        row[`p${index + 1}`] = v || 0;
      });
      return row;
    });
  };

  const nameRenderer = params => {
    return <Typography variant="body1">{params.value}</Typography>;
  };

  const cellRenderer = params => {
    const value = <FormattedNumber format="decimal" value={params.value} />;
    // Determine growth
    const {
      column: { colIdx },
      rowData
    } = params.dependentValues;
    const isFirst = colIdx === 1;
    const previousValue = rowData[`p${colIdx - 1}`];
    const formattedGrowth = isFirst
      ? '--'
      : renderGrowth(params.value, previousValue);

    return (
      <div className={classes.growthValue}>
        <Typography
          variant="body2"
          color={
            isFirst && rowData.key === 'price' ? 'textSecondary' : 'textPrimary'
          }
        >
          {value}
        </Typography>
        {!isFirst && (
          <div className={classes.percentContainer}>
            <Typography variant="overline" className={classes.percentValue}>
              {formattedGrowth}
            </Typography>
          </div>
        )}
      </div>
    );
  };

  const renderGrowth = (currentValue, previousValue) => {
    const { type, value } = flowForecastingStore.getGrowthChange(
      currentValue,
      previousValue
    );
    const format = type === 'percent' ? 'percent' : 'decimal';

    const valueSign = value > 0 ? '+' : '';

    const growthIcon =
      currentValue > previousValue ? (
        <ArrowUpIcon className="up" viewBox="7 6 10 10" />
      ) : currentValue < previousValue ? (
        <ArrowDownIcon className="down" viewBox="7 7 10 10" />
      ) : null;

    return (
      <React.Fragment>
        {growthIcon}
        {valueSign}
        <FormattedNumber format={format} value={value} />
      </React.Fragment>
    );
  };

  const onRowUpdatedFn = ({ rowIdx, cellKey, updated }) => {
    const { forecast } = values;
    const dataIndex = cellKey.substr(1) - 1;
    const growthKey = growthRows[rowIdx].key; // map row index to forecasting key (cash, recognition, invoice
    const rowValues = forecast[growthKey]; // copy existing row data
    // if (growthKey === 'price') {
    //   // first price value inherits from the pricing cash total
    //   rowValues[0] = cashTotal;
    // }
    const type = 'flat';
    const oldValue = parseFloat(rowValues[dataIndex]) || 0;
    const priorPeriodValue = parseFloat(rowValues[dataIndex - 1]) || 0;
    const evaluatedValue = isValidExpression(updated)
      ? evaluateExpression(updated, priorPeriodValue)
      : updated;
    // "or zero" prevents NaN from spreading to viewModel and breaking totals
    let value = Math.max(0, parseFloat(evaluatedValue || 0));
    // round to 2 decimal digits
    value = Math.round(value * 100) / 100;
    if (isValidNumber(value) && value !== oldValue) {
      onRowUpdated({ value, type, priorPeriodValue }, growthKey, dataIndex);
    }
  };

  const checkCellEditable = (col, rowData) => {
    return !(col.key === 'p1' && rowData.key === 'price');
  };

  const isValidNumber = value => {
    return !isNaN(value) && value !== Infinity;
  };

  const isValidExpression = value => {
    return RE_EXPRESSION.test(value) && !RE_UNSAFE_EXPRESSION.test(value);
  };

  const evaluateExpression = (value, oldValue) => {
    const parsedExpression = String(value).replace(/[+\-0-9.]+%/g, v => {
      const percent = parseFloat(v);
      return ((100 + percent) * oldValue) / 100;
    });
    return eval(parsedExpression);
  };

  const getCellActions = (column, rowData, rowIdx) => {
    if (column.key === 'name') {
      return [
        {
          icon: <MoreVertIcon className={classes.cellActionIcon} />,
          callback: onShowGrowthMenu(rowIdx)
        }
      ];
    }
  };

  const onShowGrowthMenu = rowIdx => event => {
    viewStore.setSelected({ rowIdx });
    viewStore.toggleFlowGrowthContextMenu(event.currentTarget);
  };

  const onShowAutofill = () => {
    viewStore.toggleAutofillGrowthDialog();
    viewStore.toggleFlowGrowthContextMenu();
  };

  const onApplyGrowth = schedule => {
    const key = viewStore.selected.key;
    flowForecastingStore.setGrowthValues(key, schedule);
    const forecast = update(values.forecast, {
      [key]: { $set: schedule }
    });
    setFieldValue('forecast', flowForecastingStore.adjustLength(forecast));
  };

  const onClearRowValues = () => {
    const { rowIdx } = selectedItem;
    const key = rowIdx === 0 ? 'price' : 'quantity';
    const forecast = update(values.forecast, {
      [key]: { $set: getZeroArray(values.forecast[key].length) }
    });
    setFieldValue('forecast', forecast);
    viewStore.toggleFlowGrowthContextMenu();
  };

  const rowCount = getRowCount();

  if (rowCount) {
    generateRows();
  }

  return (
    <Observer>
      {() => (
        <>
          <Table
            rowGetter={rowGetter}
            rowCount={rowCount}
            rowHeight={64}
            headerHeight={26}
            enableCellSelect={true}
            onRowUpdated={onRowUpdatedFn}
            getCellActions={getCellActions}
          >
            {getColumns()}
          </Table>

          <Menu
            MenuListProps={{ disablePadding: true, dense: true }}
            getContentAnchorEl={null}
            anchorOrigin={{ horizontal: 'right', vertical: -4 }}
            TransitionComponent={Fade}
            anchorEl={viewStore.flowGrowthContextMenuEl}
            open={viewStore.isFlowGrowthContextMenuShown}
            onClose={viewStore.toggleFlowGrowthContextMenu}
          >
            <MenuItem onClick={onShowAutofill}>Auto-fill...</MenuItem>
            <Divider />
            <MenuItem onClick={onClearRowValues}>Clear values</MenuItem>
          </Menu>

          <AutofillGrowthDialog
            open={viewStore.isAutofillGrowthDialogShown}
            onClose={viewStore.toggleAutofillGrowthDialog}
            onConfirm={onApplyGrowth}
          />
        </>
      )}
    </Observer>
  );
};

GrowthTable.propTypes = {
  rowsToDisplay: PropTypes.arrayOf(PropTypes.object),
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

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  selectedItem: stores.viewStore.selected,
  flowForecastingStore: stores.flowForecastingStore
});

export default compose(inject(mapStateToProps))(GrowthTable);

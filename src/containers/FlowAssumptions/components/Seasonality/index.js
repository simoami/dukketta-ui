import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { inject, Observer } from 'mobx-react';
import { compose } from 'recompose';
import { FormattedNumber } from 'react-intl';
import { ErrorMessage } from 'formik';
import { lighten } from '@material-ui/core/styles/colorManipulator';
import green from '@material-ui/core/colors/green';
import { makeStyles } from '@material-ui/styles';
import withMobileDialog from '@material-ui/core/withMobileDialog';
import Toolbar from '@material-ui/core/Toolbar';
import Menu from '@material-ui/core/Menu';
import Fade from '@material-ui/core/Fade';
import MenuItem from '@material-ui/core/MenuItem';
import Divider from '@material-ui/core/Divider';
import Typography from '@material-ui/core/Typography';
import Tooltip from '@material-ui/core/Tooltip/Tooltip';
import AddCircleOutlineIcon from '@material-ui/icons/AddCircleOutline';
import RemoveCircleOutlineIcon from '@material-ui/icons/RemoveCircleOutline';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import WarningIcon from '@material-ui/icons/Warning';
import Collapse from '@material-ui/core/Collapse';
import Chip from '@material-ui/core/Chip';
import red from '@material-ui/core/colors/red';
import NotificationBar from 'components/NotificationBar';
import Table, { TableColumn } from 'components/Table';
import SeasonalityChart from './SeasonalityChart';

const baseColor = green[400];

const useStyles = makeStyles(theme => ({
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
  },
  tinyChart: {
    border: `1px solid ${theme.standards.colors.gray[300]}`,
    display: 'flex',
    alignItems: 'center',
    marginLeft: theme.spacing(2),
    borderRadius: 20,
    padding: theme.spacing(0, 1)
  },
  chartYear: {
    marginRight: theme.spacing(1)
  }
}));

const Seasonality = ({
  className,
  error,
  values,
  selectedItem,
  setFieldValue,
  setFieldTouched,
  viewStore
}) => {
  const classes = useStyles();

  const [showSeasonality, setShowSeasonality] = useState(false);

  let rows = [];

  const onToggleEditSeasonality = () => {
    setShowSeasonality(!showSeasonality);
  };

  const rowGetter = i => {
    return rows[i];
  };

  const getRowCount = () => {
    return values ? Math.ceil(values.seasonality.length / 12) : 0;
  };

  const rowCount = getRowCount();

  const generateRows = () => {
    const tableRows = [];
    for (let y = 0; y < rowCount; y++) {
      const year = y + 1;
      const isLastYear = year === rowCount;
      const row = {
        key: 'label',
        name: isLastYear ? `Years ${year}+` : `Year ${year}`,
        isLastYear
      };
      for (let p = 0; p < 12; p++) {
        const period = p + 1;
        row[`p${period}`] = values.seasonality[p + y * 12]; // scale up to percent rendering / editing
      }
      tableRows.push(row);
    }
    rows = tableRows;
    return tableRows;
  };

  const getColumns = () => {
    const columns = [];

    columns.push(
      <TableColumn
        key="name"
        headerName="SEASONALITY"
        width={160}
        cellRenderer={nameCellRenderer}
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
        cellRenderer,
        editable: checkCellEditable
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
        cellRenderer={totalRenderer}
        getRowMetaData={getSeasonalityTotal}
      />
    );
    return columns;
  };

  const nameCellRenderer = params => {
    return <React.Fragment>{params.value}</React.Fragment>;
  };

  const onAddRow = () => {
    const lastRowIdx = getRowCount() - 1;
    const offset = lastRowIdx * 12;
    const lastRowCopy = values.seasonality.slice(offset, offset + 12);
    const seasonality = values.seasonality.concat(lastRowCopy);
    setFieldValue('seasonality', seasonality);
    setFieldTouched('seasonality');
  };

  const onRemoveRow = rowIndex => () => {
    const offset = rowIndex * 12;
    const seasonality = values.seasonality.slice();
    seasonality.splice(offset, 12);
    setFieldValue('seasonality', seasonality);
    setFieldTouched('seasonality');
  };

  const cellRenderer = params => {
    const neutralValue = 0.1;
    const scale = 10; // Math.sqrt(100);
    // scale value to approach full color on small values
    let value = Math.min(1, Math.sqrt(params.value) / scale);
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

  const totalRenderer = params => {
    const {
      dependentValues: { rowIndex, total = 0 }
    } = params;

    const value = total ? (
      <FormattedNumber format="percent" value={total / 100} />
    ) : (
      '--'
    );
    let showWarning = false;
    let showValid = false;
    let message = '';

    // if (total === 0) {
    //   showWarning = false;
    //   showValid = false;
    // }
    if (!isYearValid(rowIndex + 1)) {
      // ah the float type
      showWarning = true;
      message = 'Monthly values should sum up to 100%';
    } else {
      showValid = true;
      message = ' Monthly values sum up to 100%';
    }
    const id = `flow-seasonality-total-${rowIndex}`;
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

  const getSeasonalityTotal = (rowData, column, rowIndex) => {
    const total = getTotalByRow(rowIndex);
    return { column, total, rowIndex };
  };

  const checkCellEditable = (col, rowData) => {
    return col.key !== 'label' && rowData.key !== 'total';
  };

  const onRowUpdated = ({ rowIdx: rowIndex, cellKey, updated }) => {
    const dataIndex = cellKey.substr(1) - 1 + rowIndex * 12;
    let value = Math.min(100, Math.max(0, parseFloat(updated) || 0)); // "or zero" prevents NaN from spreading to viewModel and breaking totals
    const seasonality = values.seasonality.slice();
    //value = Math.round(value * 1000000) / 1000000;
    const oldValue = parseFloat(seasonality[dataIndex]) || 0;
    if (value !== oldValue) {
      seasonality[dataIndex] = value;
      setFieldValue('seasonality', seasonality);
      setFieldTouched('seasonality');
    }
  };

  const getCellActions = (column, rowData, rowIndex) => {
    const years = Math.ceil(values.seasonality.length / 12);
    const maxYears = 5;
    const actions = [];
    if (column.key === 'name') {
      actions.push({
        icon: <MoreVertIcon className={classes.cellActionIcon} />,
        callback: onShowOptionsMenu(rowIndex)
      });
      // allow remove if more than one row
      if (years > 1) {
        actions.push({
          icon: <RemoveCircleOutlineIcon className={classes.cellActionIcon} />,
          callback: onRemoveRow(rowIndex)
        });
      }
      if (rowData.isLastYear && years < maxYears) {
        actions.push({
          icon: <AddCircleOutlineIcon className={classes.cellActionIcon} />,
          callback: onAddRow
        });
      }
    }
    return actions;
  };

  const onShowOptionsMenu = rowIndex => event => {
    viewStore.setSelected({ rowIndex });
    viewStore.toggleSeasonalityOptionsContextMenu(event.currentTarget);
  };

  const onFillEqually = () => {
    viewStore.toggleSeasonalityOptionsContextMenu();
    const { rowIndex } = selectedItem;
    const offset = rowIndex * 12;
    const seasonality = values.seasonality.slice();
    // round to 4 decimal digits
    const monthValue = Math.round((100 / 12) * 10000) / 10000;
    let sum = 0;
    let i = offset;
    for (; i < offset + 11; i++) {
      sum = sum + monthValue;
      seasonality[i] = monthValue;
    }
    // fill the last value to tally up to 100%
    seasonality[i] = 100 - sum;
    setFieldValue('seasonality', seasonality);
    setFieldTouched('seasonality');
  };

  const onFillZerosEqually = () => {
    viewStore.toggleSeasonalityOptionsContextMenu();
    const { rowIndex } = selectedItem;

    const offset = rowIndex * 12;
    const seasonality = values.seasonality.slice();
    const row = seasonality.slice(offset, offset + 12);
    const zeroCount = row.filter(x => x === 0).length;
    const total = getTotalByRow(rowIndex);
    if (total >= 100) {
      return;
    }
    // round to 4 decimal digits
    const monthValue = Math.round(((100 - total) / zeroCount) * 10000) / 10000;
    let sum = total;
    const indexes = row.reduce((acc, curr, index) => {
      if (curr === 0) {
        acc.push(index);
      }
      return acc;
    }, []);

    let index;
    for (let i = 0; i < indexes.length; i++) {
      sum = sum + monthValue;
      index = indexes[i] + offset;
      seasonality[index] = monthValue;
    }
    // fill the last value to tally up to 100%
    seasonality[index] = monthValue + 100 - sum;
    setFieldValue('seasonality', seasonality);
    setFieldTouched('seasonality');
  };

  const onClearRowValues = () => {
    viewStore.toggleSeasonalityOptionsContextMenu();
    const { rowIndex } = selectedItem;
    const offset = rowIndex * 12;
    const seasonality = values.seasonality.slice();
    for (let i = offset; i < offset + 12; i++) {
      seasonality[i] = 0;
    }
    setFieldValue('seasonality', seasonality);
    setFieldTouched('seasonality');
  };

  const getTotalByRow = rowIndex => {
    const offset = rowIndex * 12;
    // Fetch a 12 period slice to represent a given row
    const row = values.seasonality.slice(offset, offset + 12);
    return row.reduce((a, b) => a + b, 0);
  };

  const isYearValid = year => {
    return Math.abs(getTotalByRow(year - 1) - 100) < 0.001;
  };

  // const isValid = () => {
  //   const years = rowCount;
  //   for (let i = 0; i < years; i++) {
  //     if (!isYearValid(i + 1)) {
  //       return false;
  //     }
  //   }
  //   return true;
  // };

  // const onSave = () => {
  //   if (!isValid()) {
  //     // notificationStore.warning(
  //     //   'Rows should sum up to 100% before you can save'
  //     // );
  //     return;
  //   }
  //   setFieldValue('seasonality', values.seasonality);
  // };

  if (rowCount) {
    generateRows();
  }

  return (
    <Observer>
      {() => (
        <div className={className}>
          <Toolbar disableGutters>
            <Typography variant="h6">Seasonality</Typography>
            <Fade in={!showSeasonality}>
              <div className={classes.tinyChart}>
                <Typography variant="overline" className={classes.chartYear}>
                  {values.seasonality.length > 12 ? 'Y1' : 'Y1+'}
                </Typography>
                <SeasonalityChart data={values.seasonality} />
              </div>
            </Fade>
            <div style={{ flex: 1 }} />
            <Chip
              label="Edit"
              variant={showSeasonality ? 'default' : 'outlined'}
              color={showSeasonality ? 'primary' : 'default'}
              className={classes.toolbarButton}
              onClick={onToggleEditSeasonality}
            />
          </Toolbar>
          {error && (
            <NotificationBar
              type="error"
              message={<ErrorMessage name="seasonality" />}
              effect="scale"
            />
          )}
          <Collapse in={showSeasonality}>
            <Typography variant="body2" className={classes.instructions}>
              Configure the monthly seasonality for up to 5 years. Each row must
              sum up to 100%. The last year applies to subsequent years.
            </Typography>

            <Table
              rowGetter={rowGetter}
              rowCount={rowCount}
              rowHeight={40}
              headerHeight={26}
              enableCellSelect={true}
              onRowUpdated={onRowUpdated}
              getCellActions={getCellActions}
            >
              {getColumns()}
            </Table>
          </Collapse>
          <Menu
            MenuListProps={{ disablePadding: true, dense: true }}
            getContentAnchorEl={null}
            anchorOrigin={{ horizontal: 'right', vertical: -4 }}
            TransitionComponent={Fade}
            anchorEl={viewStore.seasonalityOptionsContextMenuShownEl}
            open={viewStore.isSeasonalityOptionsContextMenuShown}
            onClose={viewStore.toggleSeasonalityOptionsContextMenu}
          >
            <MenuItem onClick={onFillEqually}>
              Fill all periods equally
            </MenuItem>
            <MenuItem onClick={onFillZerosEqually}>
              Fill empty periods equally
            </MenuItem>
            <Divider />
            <MenuItem onClick={onClearRowValues}>Clear values</MenuItem>
          </Menu>
        </div>
      )}
    </Observer>
  );
};

Seasonality.propTypes = {
  className: PropTypes.string,
  error: PropTypes.string,
  flowId: PropTypes.string,
  values: PropTypes.object,
  setFieldValue: PropTypes.func.isRequired,
  setFieldTouched: PropTypes.func.isRequired,
  selectedItem: PropTypes.object,
  viewStore: PropTypes.object
};

const mapStateToProps = stores => ({
  flow: stores.flowStore.item,
  notificationStore: stores.notificationStore,
  viewStore: stores.viewStore,
  selectedItem: stores.viewStore.selected
});

export default compose(
  withMobileDialog(),
  inject(mapStateToProps)
)(Seasonality);

import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';

// Components
import { FormattedNumber } from 'react-intl';
import Table, { TableColumn }           from 'components/Table';
import ArrowUpIcon                      from '@material-ui/icons/ArrowDropUp';
import ArrowDownIcon                    from '@material-ui/icons/ArrowDropDown';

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
  }
});

const mapStateToProps = stores => ({
  project: stores.entityStore.item && stores.entityStore.item.project,
  forecasting: stores.flowForecastingStore.viewModel,
  projectStore: stores.projectStore,
  viewStore: stores.viewStore,
  properties: stores.flowStore.viewModel,
  updatingProperties: stores.flowStore.updating,
  updatingForecasting: stores.flowForecastingStore.updating,
  flowStore: stores.flowStore,
  flowForecastingStore: stores.flowForecastingStore,
  error: stores.flowForecastingStore.error
});

@inject(mapStateToProps)
@observer
class GrowthProfile extends React.Component {

  growthRows = [];

  growthKeys = {
    0: 'priceGrowth',
    1: 'total'
  };

  getColumns() {

    const columns = [];
    const { classes, project, viewType, forecasting } = this.props;
    const startPeriod = project && project.startPeriod || '';
    const startYear = startPeriod ? parseInt(startPeriod.split('-')[0], 10) : 0;

    columns.push(<TableColumn key="name"
                              headerName=" "
                              width={140}
                              headerClass={classes.yearHeader}
                              pinned
                              suppressSelection />);
    { (forecasting.priceGrowthValues || []).forEach((v, index) => {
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
        editable: this.checkCellEditable,
        editor: index > 0 ? 'numeric' : null
      });
      columns.push(component);
    })}
    return columns;
  }

  rowGetter = (i) => {
    return this.growthRows[i];
  };

  getRowCount = () => {
    if (!Object.keys(this.props.forecasting.model).length) {
      return 0;
    }
    return 2;
  };

  generateRows = () => {

    const { forecasting } = this.props;
    const rows = [
      { key: 'priceGrowth', name: 'Growth'},
      { key: 'total', name: 'Total'}
    ];
    forecasting.priceGrowthValues.forEach((v, index) => {

      const priceGrowth = v;
      const priceGrowthType = forecasting.priceGrowthType[index];
      const total = forecasting.priceValues[index];
      const colValues = {
        priceGrowth,
        priceGrowthType,
        total
      };
      rows[0][`data${index+1}`] = colValues;
      rows[0][`p${index+1}`] = colValues.priceGrowth;
      rows[1][`data${index+1}`] = colValues;
      rows[1][`p${index+1}`] = colValues.total;
    });
    this.growthRows = rows;
    return rows;
  };

  cellRenderer = (params) => {

    const { rowIdx } = params.dependentValues;
    if (rowIdx === 0) {
      return this.growthRenderer(params.value, params);
    }
    return this.totalRenderer(params.value);
  };

  growthRenderer = (value, params) => {

    const { classes } = this.props;
    const { column, rowData } = params.dependentValues;
    const data = rowData[`data${column.colIdx}`];
    const dataIndex = column.colIdx - 1;
    const growthType = data.priceGrowthType;
    const oldValue = parseFloat(rowData[`p${dataIndex}`]) || 0;
    const isFirst = column.colIdx === 1;

    const growthIcon = value > oldValue ?
      <ArrowUpIcon className="up" viewBox="7 6 10 10"/> :
      value < oldValue ?
      <ArrowDownIcon className="down" viewBox="7 7 10 10"/> :
      null;

    return (
      <div className={classes.growthValue}>
        { !isFirst && growthType === 'percent' && growthIcon }
        { isFirst ? '–' : <FormattedNumber format="percent" value={value / 100} /> }
      </div>
    );
  };

  totalRenderer = (value) => {

    return <FormattedNumber format="decimal" value={value} />;
  };


  periodHeaderRenderer = (column, index) => {

    const { classes, viewType } = this.props;
    if (viewType === 'yearly') {
      return <span>{column.headerName}</span>
    }
    const year = Math.ceil((index + 1) / 12);
    const month = (index % 12) + 1;
    return month === 1 ?
      (<span>
        <span className={classes.headerYear}>Y{year}</span>
        <span className={classes.headerMonth}>M{month}</span>
      </span>) :
      <span>M{month}</span>;
  };

  checkCellEditable = (col, rowData) => {

    return col.key !== 'p1' && rowData.key !== 'total';
  };

  onRowUpdated = ({ rowIdx, cellKey, updated }) => {

    const forecasting = this.props.forecasting;
    const dataIndex = cellKey.substr(1) - 1;
    const growthKey = this.growthKeys[rowIdx]; // map row index to forecasting key (cash, recognition, invoice
    const rowData = [...forecasting[`${growthKey}Values`]]; // copy existing row data
    const value = parseFloat(updated[cellKey]) || 0; // "or zero" prevents NaN from spreading to viewModel and breaking totals
    const oldValue = parseFloat(rowData[dataIndex]) || 0;
    if (value !== oldValue && typeof this.props.onRowUpdated === 'function') {
      this.props.onRowUpdated(value, growthKey, dataIndex);
    }
  };

  render() {

    const rowCount = this.getRowCount();

    if (rowCount) {
      this.generateRows();
    }

    return <Table
      rowGetter={this.rowGetter}
      rowCount={rowCount}
      rowHeight={40}
      headerHeight={26}
      enableCellSelect={true}
      onRowUpdated={this.onRowUpdated}
      getCellActions={this.getCellActions}
    >
      { this.getColumns() }
    </Table>
  }
}

GrowthProfile.propTypes = {
  classes: PropTypes.object.isRequired,
  viewType: PropTypes.string.isRequired,
  onRowUpdated: PropTypes.func
};

export default withStyles(styles)(GrowthProfile);

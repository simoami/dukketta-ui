import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import GrowthEditor           from '../editors/GrowthEditor';

// Components
import { FormattedNumber } from 'react-intl';
import Table, { TableColumn }           from 'components/Table';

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
        editor: index > 0 ? GrowthEditor : null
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

      const priceGrowth = v || 0;
      const priceGrowthType = forecasting.priceGrowthType[index];
      const total = forecasting.priceValues[index] || 0;
      const colValues = {
        priceGrowth,
        priceGrowthType,
        total
      };
      rows[0][`data${index+1}`] = colValues;
      rows[0][`p${index+1}`] = priceGrowth;
      rows[1][`data${index+1}`] = colValues;
      rows[1][`p${index+1}`] = total;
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
    const growthType = data.priceGrowthType;
    const isFirst = column.colIdx === 1;

    const valueSign = value > 0 ? '+' : '';

    const percentValue = <FormattedNumber format="percent" value={value / 100} />;
    const flatValue =  <span>{valueSign}<FormattedNumber format="decimal" value={value} /></span>;

    const valueElement = growthType === 'percent' ? percentValue : flatValue;
    return (
      <div className={classes.growthValue}>
        {/*{ !isFirst && growthType === 'percent' && growthIcon }*/}
        { isFirst ? '–' : valueElement }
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
    const monthLabel = `P${month}`;
    const yearLabel = `Y${year}`;
    return month === 1 ?
      (<span>
        <span className={classes.headerYear}>{yearLabel}</span>
        <span className={classes.headerMonth}>{monthLabel}</span>
      </span>) :
      <span>{monthLabel}</span>;
  };

  checkCellEditable = (col, rowData) => {

    return col.key !== 'p1' && rowData.key !== 'total';
  };

  onRowUpdated = ({ rowIdx, cellKey, updated }) => {

    const forecasting = this.props.forecasting;
    const dataIndex = cellKey.substr(1) - 1;
    const growthKey = this.growthKeys[rowIdx]; // map row index to forecasting key (cash, recognition, invoice
    const rowValues = [...forecasting[`${growthKey}Values`]]; // copy existing row data
    const rowTypes = [...forecasting[`${growthKey}Type`]]; // copy existing row data
    const value = parseFloat(updated.value) || 0; // "or zero" prevents NaN from spreading to viewModel and breaking totals
    const type = updated.type; // "or zero" prevents NaN from spreading to viewModel and breaking totals
    const oldValue = parseFloat(rowValues[dataIndex]) || 0;
    const oldType = rowTypes[dataIndex];
    if ((value !== oldValue || type != oldType) && typeof this.props.onRowUpdated === 'function') {
      this.props.onRowUpdated({ value, type }, growthKey, dataIndex);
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

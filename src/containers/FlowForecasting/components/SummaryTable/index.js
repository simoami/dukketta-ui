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
  forecasting: stores.flowForecastingStore.viewModel,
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
class SummaryTable extends React.Component {

  summaryRows = [];

  summaryKeys = {
    0: 'price',
    1: 'quantity',
    2: 'total'
  };

  getColumns() {

    const columns = [];
    const { classes, viewType, forecasting } = this.props;

    columns.push(<TableColumn key="name"
                              headerName=" "
                              width={140}
                              headerClass={classes.yearHeader}
                              pinned
                              suppressSelection />);
    { (forecasting.price || []).forEach((v, index) => {
      const key = `p${index + 1}`;
      const name = `${viewType === 'monthly' ? 'M' : 'Y'}${index + 1}`;
      const component = React.createElement(TableColumn, {
        key,
        headerName: name,
        width: 100,
        align: 'center',
        cellClass: classes.cellClass,
        cellRenderer: this.cellRenderer,
        headerRenderer: this.periodHeaderRenderer
      });
      columns.push(component);
    })}
    return columns;
  }

  rowGetter = (i) => {
    return this.summaryRows[i];
  };

  getRowCount = () => {
    if (!Object.keys(this.props.forecasting.model).length) {
      return 0;
    }
    return 3;
  };

  // generateRows = () => {
  //
  //   const { forecasting, initialQuantity, unitPrice } = this.props;
  //   const rows = [
  //     { key: 'price', name: 'Price'},
  //     { key: 'quantity', name: 'Quantity'},
  //     { key: 'total', name: 'Total (PxQ)'}
  //   ];
  //   forecasting.price.forEach((v, index) => {
  //
  //     const priceGrowth = forecasting.priceGrowth[index];
  //     const quantityGrowth = forecasting.quantityGrowth[index];
  //     const priceGrowthType = forecasting.priceGrowthType[index];
  //     const quantityGrowthType = forecasting.quantityGrowthType[index];
  //
  //     const colValues = {
  //       priceGrowth: priceGrowth,
  //       priceGrowthType: priceGrowthType,
  //       quantityGrowth: quantityGrowth,
  //       quantityGrowthType: quantityGrowthType
  //     };
  //     rows[0][`data${index+1}`] = colValues;
  //     rows[0][`p${index+1}`] = colValues.priceGrowth;
  //     rows[1][`data${index+1}`] = colValues;
  //     rows[1][`p${index+1}`] = colValues.quantityGrowth;
  //   });
  //   this.summaryRows = rows;
  //   return rows;
  // };

  generateRows = () => {

    const { forecasting } = this.props;
    const rows = [
      { key: 'price', name: 'Price'},
      { key: 'quantity', name: 'Quantity'},
      { key: 'total', name: 'Total (P*Q)'}
    ];
    forecasting.price.forEach((v, index) => {

      const priceGrowth = forecasting.priceGrowth[index];
      const quantityGrowth = forecasting.quantityGrowth[index];
      const priceGrowthType = forecasting.priceGrowthType[index];
      const quantityGrowthType = forecasting.quantityGrowthType[index];

      const price = forecasting.price[index];
      const quantity = forecasting.quantity[index];

      const colValues = {
        price: price,
        priceGrowth: priceGrowth,
        priceGrowthType: priceGrowthType,
        quantity: quantity,
        quantityGrowth: quantityGrowth,
        quantityGrowthType: quantityGrowthType,
        total: price * quantity
      };
      rows[0][`data${index+1}`] = colValues;
      rows[0][`p${index+1}`] = colValues.price;
      rows[1][`data${index+1}`] = colValues;
      rows[1][`p${index+1}`] = colValues.quantity;
      rows[2][`data${index+1}`] = colValues;
      rows[2][`p${index+1}`] = colValues.total;
    });
    this.summaryRows = rows;
    return rows;
  };


  // cellRenderer = (params) => {
  //
  //   const { classes } = this.props;
  //   const { column, rowData } = params.dependentValues;
  //   const data = rowData[`data${column.colIdx}`];
  //   const key = rowData.key;
  //   const dataIndex = column.key.substr(1) - 1;
  //   const oldValue = parseFloat(rowData[`p${dataIndex}`]) || 0;
  //
  //   const growthIcon = data[key] > oldValue ?
  //     <ArrowUpIcon className="up" viewBox="7 6 10 10"/> :
  //     data[key] < oldValue ?
  //     <ArrowDownIcon className="down" viewBox="7 7 10 10"/> :
  //     null;
  //   const isFirst = column.key === 'p1';
  //
  //   return <div className={classes.growthValue}>
  //     { !isFirst && data[`${key}Type`] === 'percent' && growthIcon }
  //     <FormattedNumber format="percent" value={params.value / 100} />
  //   </div>;
  // };

  cellRenderer = (params) => {

    const { rowIdx, column, rowData } = params.dependentValues;
    const data = rowData[`data${column.colIdx}`];
    if (rowIdx === 0) {
      return this.priceRenderer(params.value, data, column.colIdx);
    }
    if (rowIdx === 1) {
      return this.quantityRenderer(params.value, data, column.colIdx);
    }
    return this.totalRenderer(params.value);
  };

  priceRenderer = (value, data, colIdx) => {

    const { classes } = this.props;
    const growth = data.priceGrowth;
    const growthType = data.priceGrowthType;
    const growthIcon = growth < 0 ? <ArrowDownIcon className="down" viewBox="7 7 10 10"/> : <ArrowUpIcon className="up" viewBox="7 6 10 10"/>;
    const isFirst = colIdx === 1;

    return (
      <div className={classes.growthValue}>
        { !isFirst && growthType === 'percent' && growthIcon }
        <FormattedNumber format="decimal" value={value} />
      </div>
    );
  };

  quantityRenderer = (value, data, colIdx) => {

    const { classes } = this.props;
    const growth = data.quantityGrowth;
    const growthType = data.quantityGrowthType;
    const growthIcon = growth < 0 ? <ArrowDownIcon className="down" viewBox="7 7 10 10"/> : <ArrowUpIcon className="up" viewBox="7 6 10 10"/>;
    const isFirst = colIdx === 1;

    return (
      <div className={classes.growthValue}>
        { !isFirst && growthType === 'percent' && growthIcon }
        <FormattedNumber value={value} />
      </div>
      );
  };

  totalRenderer = (value) => {

    return <FormattedNumber format="decimal" value={value} />;
  };


  periodHeaderRenderer = (column, index) => {

    const { classes, viewType } = this.props;
    if (viewType === 'yearly') {
      return <span>Y{index + 1}</span>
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
    >
      { this.getColumns() }
    </Table>
  }
}

SummaryTable.propTypes = {
  classes: PropTypes.object.isRequired,
  viewType: PropTypes.string.isRequired
};

export default withStyles(styles)(SummaryTable);

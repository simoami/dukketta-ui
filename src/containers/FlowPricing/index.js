import React                  from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { copy, classnames }   from 'core/helpers/common';

// Components
import { FormattedMessage, FormattedDate, injectIntl } from 'react-intl';
import CircularProgress                 from '@material-ui/core/CircularProgress';
import Fade                             from '@material-ui/core/Fade';
import Divider                          from '@material-ui/core/Divider';
import Menu                             from '@material-ui/core/Menu';
import MenuItem                         from '@material-ui/core/MenuItem';
import Grid                             from '@material-ui/core/Grid';
import Button                           from '@material-ui/core/Button';
import MoreVertIcon                     from '@material-ui/icons/MoreVert';
import Tooltip                          from '@material-ui/core/Tooltip';
import Typography                       from '@material-ui/core/Typography';
import TextField                        from '@material-ui/core/TextField';
import InputAdornment                   from '@material-ui/core/InputAdornment';
import CheckCircleIcon                  from '@material-ui/icons/CheckCircle';
import WarningIcon                      from '@material-ui/icons/Warning';
import ArrowIcon                        from '@material-ui/icons/PlayArrow';
import Table, { TableColumn }           from 'components/Table';
import HelpIcon                         from 'components/HelpIcon';
import AutofillPricingDialog            from './components/AutofillPricingDialog'
import Currency                         from 'components/Currency';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
    backgroundColor: theme.palette.common.white
  }),
  actionBar: {
    marginTop: theme.spacing.unit
  },
  button: {
    marginRight: theme.spacing.unit
  },
  cellClass: {
    fontSize: '90%',
    fontWeight: theme.typography.fontWeightRegular
  },
  totalCell: {
    fontSize: '90%',
    fontWeight: theme.typography.fontWeightRegular,
    color: theme.palette.text.secondary,
    paddingRight: theme.spacing.unit * 2
  },
  totalIcon: {
    position: 'absolute',
    top: 2,
    right: 0
  },
  checkIcon: {
    color: theme.palette.success.dark,
    background: 'white',
    marginLeft: theme.spacing.unit / 2,
    borderRadius: '50%',
    width: 12,
    height: 12
  },
  warningIcon: {
    color: theme.palette.text.secondary,
    marginLeft: theme.spacing.unit / 2,
    borderRadius: '50%',
    width: 12,
    height: 12
  },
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
  tooltip: {
    maxWidth: 300
  },
  yearHeader: {
    justifyContent: 'flex-end'
  },
  yearTwisty: {
    borderRadius: 2,
    paddingLeft: theme.spacing.unit,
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
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

const mapStateToProps = stores => ({
  entity: stores.entityStore.item,
  project: stores.entityStore.item && stores.entityStore.item.project,
  pricing: stores.flowPricingStore.viewModel,
  years: stores.flowPricingStore.years,
  viewStore: stores.viewStore,
  properties: stores.flowStore.viewModel,
  loadingProperties: stores.flowStore.loading,
  loadingPricing: stores.flowPricingStore.loading,
  updatingProperties: stores.flowStore.updating,
  updatingPricing: stores.flowPricingStore.updating,
  flowStore: stores.flowStore,
  flowPricingStore: stores.flowPricingStore,
  error: stores.flowPricingStore.error
});

@inject(mapStateToProps)
@observer
class FlowPricing extends React.Component {

  state = {
    unitPriceError: null,
    assetUsefulLife: null
  };

  pricingKeys = {
    0: 'cash',
    1: 'recognition',
    2: 'invoice'
  };

  pricingRows = [];

  componentDidMount() {

    this.loadData(this.props.flowId);
  }

  componentDidUpdate(prevProps) {

    if (this.props.flowId !== prevProps.flowId) {
      this.loadData(this.props.flowId);
    }
  }

  componentWillUnmount() {

    this.props.properties.reset();
    this.props.pricing.reset();
  }

  loadData = (id) => {

    this.props.flowPricingStore.getByFlowId(id);
  };

  cellRenderer = (params) => {

    return params.value ? this.props.intl.formatNumber(params.value, { format: 'decimal'}) : '–';
  };

  periodHeaderRenderer = (column, index) => {

    const { classes, project } = this.props;
    const startYear = project && project.year || 0;
    const hasYear = startYear > 0;
    const year = Math.ceil((index + 1) / 12);
    const month = (index % 12) + 1;
    const monthLabel = hasYear ? <FormattedDate value={ new Date(year, month - 1, 1) } month="short"/> : `M${month}`;
    return month === 1 ?
      (<span>
        <span className={classes.headerYear}>{ hasYear ? startYear + year - 1 : `Y${year}`}</span>
        <span className={classes.headerMonth}>{ monthLabel }</span>
      </span>) :
      <span>{monthLabel}</span>;
  };

  yearsHeaderRenderer = () => {

    const { classes, intl, years, viewStore: { isFlowPricingYearsMenuShown } } = this.props;
    const description = intl.formatMessage({ id: 'flows.pricing.timespan.label' });
    return (
      <Tooltip classes={{popper: classes.tooltip }} id="tooltip-flow-pricing-years-label" placement="top" title={description}>
        <div className={classnames({
          [classes.yearTwisty]: true,
          active: isFlowPricingYearsMenuShown
        })}
             onClick={this.onShowYearsMenu}>
          <FormattedMessage id="flows.pricing.years.unit" values={{ count: years }}/>
          <ArrowIcon viewBox="-4 -4 32 32"/>
        </div>
      </Tooltip>
    );
  };

  nameCellRenderer = (params) => {

    const { rowData } = params.dependentValues;
    return (
      <React.Fragment>
        { params.value }
        <HelpIcon key={`tooltip-flow-pricing${rowData.key}`} placement="right" text={<FormattedMessage id={`flows.pricing.${rowData.key}.outflow.description`}/>} />
      </React.Fragment>
    );
  };

  totalRenderer = (params) => {

    const { classes, properties, intl } = this.props;
    const unitPrice = parseFloat(properties.unitPrice) || 0;
    const { total, key } = params.dependentValues;
    const value = total ? intl.formatNumber(total, { format: 'decimal'}) : '–';
    let showWarning = false;
    let showValid = false;
    let message = '';
    const diff = total - unitPrice;
    if (total === 0) {
      showWarning = false;
      showValid = false;
    } else if (unitPrice === 0) {
      showWarning = true; // !isValid && unitPrice > 0 && total > 0;
      message = 'Set the unit price to validate totals';
    } else if (Math.abs(diff) > 0.000000001) {
      showWarning = true; // !isValid && unitPrice > 0 && total > 0;
      message = `Total should sum up to the unit price value of ${unitPrice}`;
    } else {
      showValid = true;
      message = 'Total matches the unit price';
    }
    const id = `flow-pricing-total-${key}`;
    return (
      <div className={classes.totalCell}>
        {value}
        <Tooltip id={id} title={message} placement="top-end">
          <div className={classes.totalIcon}>
            { showValid &&
              <CheckCircleIcon className={classes.checkIcon}/>
            }
            { showWarning &&
              <WarningIcon className={classes.warningIcon}/>
            }
          </div>
        </Tooltip>
      </div>
    );
  };

  getPricingTotal = (rowData, column, rowIdx) => {

    const key = this.pricingKeys[rowIdx];
    let total = 0;
    if (key === 'cash') {
      total = this.props.flowPricingStore.cashTotal;
    } else if (key === 'recognition') {
      total = this.props.flowPricingStore.recognitionTotal;
    } else if (key === 'invoice') {
      total = this.props.flowPricingStore.invoiceTotal;
    }
    return { column, total, key, rowIdx };
  };

  onShowPricingMenu = (rowIdx) => event => {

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

  onApplyPricingSchedule = (schedule) => {

    const key = this.props.viewStore.selected.key;
    this.props.flowPricingStore.setPricingElement(key, schedule);
  };

  onClearRowValues = () => {

    const key = this.props.viewStore.selected.key;
    this.props.flowPricingStore.clearPricing(key);
    this.props.viewStore.toggleFlowPricingContextMenu();
  };

  onTableRowUpdated = ({ rowIdx, cellKey, updated }) => {

    const pricing = this.props.pricing;
    const dataIndex = cellKey.substr(1) - 1;
    const pricingKey = this.pricingKeys[rowIdx]; // map row index to pricing key (cash, recognition, invoice
    const rowData = [...pricing[pricingKey]]; // copy existing row data
    const oldValue = parseFloat(rowData[dataIndex]) || 0;
    let value = parseFloat(updated[cellKey]) || 0; // "or zero" prevents NaN from spreading to viewModel and breaking totals
    // round the value to 2 decimal digits
    value = Math.round(value * 100) / 100;
    if (value !== oldValue) {
      rowData[dataIndex] = value; // change cell data in row.
      pricing[pricingKey] = rowData; // replace entire row for record to be marked as dirty
    }
  };

  onChange = name => event => {

    let { target: { value } } = event;
    if (name === 'unitPrice' || name === 'assetUsefulLife') {
      value = parseFloat(value) || value || '';
      this.props.properties[name] = value;
    }
    this.isValid(name, value)
  };

  onSelectYear = years => () => {

    this.props.viewStore.toggleFlowPricingYearsMenu();
    this.props.flowPricingStore.setPricingScope(years);
  };

  isValid = (name, value) => {

    let unitPriceError;
    let assetUsefulLifeError;

    if (name === 'unitPrice') {
      if (!String(value).length) {
        unitPriceError = 'Unit Price is required';
      }
      if (value < 0) {
        unitPriceError = 'Value must be positive';
      }
    }
    if (name === 'assetUsefulLife') {
      if (!String(value).length) {
        assetUsefulLifeError = 'Useful Life is required';
      }
      if (value < 0) {
        assetUsefulLifeError = 'Value must be positive';
      }
    }
    this.setState({ unitPriceError, assetUsefulLifeError });
    return !unitPriceError && !assetUsefulLifeError;
  };

  generateRows = () => {

    const { pricing, properties } = this.props;
    const rows = [
      { key: 'cash', name: 'Cash'},
      { key: 'recognition', name: 'Recognition'}
    ];
    pricing.cash.forEach((v, index) => {
      rows[0][`m${index+1}`] = v;
    });
    pricing.recognition.forEach((v, index) => {
      rows[1][`m${index+1}`] = v;
    });
    if (pricing.invoice && properties.type === 'outflow') {
      rows.push({ key: 'invoice', name: 'Invoice' });
      pricing.invoice.forEach((v, index) => {
        rows[2][`m${index+1}`] = v;
      });
    }
    this.pricingRows = rows;
    return rows;
  };

  rowGetter = (i) => {
    return this.pricingRows[i];
  };

  getRowCount = () => {
    if (!Object.keys(this.props.pricing.model).length) {
      return 0;
    }
    return this.props.properties.type === 'inflow' ? 2 : 3;
  };

  onSave = () => {

    const { pricing, properties, match, flowStore, flowPricingStore } = this.props;
    const flowId = match.params.flowId;

    if (properties.isDirty) {

      properties.submit();
      flowStore.updateById(flowId, properties.model);
    }
    if (pricing.isDirty) {

      pricing.submit();
      const data = copy(pricing.model, ['cash', 'recognition', 'invoice']);
      if (properties.type === 'inflow') {
        data.invoice = null;
      }
      flowPricingStore.updateByFlowId(flowId, data);
    }
  };

  onReset = () => {

    this.props.properties.reset();
    this.props.pricing.reset();
  };

  getCellActions = (column, rowData, rowIdx) => {

    if (column.key === 'name') {
      return [
        {
          icon: (<MoreVertIcon viewBox="-2 -2 28 28"/>),
          callback: this.onShowPricingMenu(rowIdx)
        }
      ];
    }
  };

  getColumns() {
    const columns = [];
    const { classes, pricing } = this.props;

    columns.push(<TableColumn key="name" headerName=" " width={140} headerClass={classes.yearHeader} pinned cellRenderer={this.nameCellRenderer} headerRenderer={this.yearsHeaderRenderer} suppressSelection />);
    { (pricing.cash || []).forEach((v, index) => {
      const key = `m${index + 1}`;
      const name = `M${index + 1}`;
      columns.push(<TableColumn key={key} headerName={name} width={70} align="center"
                          cellClass={classes.cellClass} cellRenderer={this.cellRenderer} headerRenderer={this.periodHeaderRenderer} editable
                          editor="numeric"/>);
    })}
    columns.push(<TableColumn key="total" headerName="Total" width={90} pinned="right" align="right" cellRenderer={this.totalRenderer} getRowMetaData={this.getPricingTotal} />);
    return columns;
  }

  render() {

    const { unitPriceError, assetUsefulLifeError } = this.state;
    const { classes, pricing, properties, project, loadingProperties, loadingPricing, updatingProperties, updatingPricing, flowStore } = this.props;
    const rowCount = this.getRowCount();
    if (rowCount) {
      this.generateRows();
    }
    const isDirty = pricing.isDirty || properties.isDirty;
    const updating = updatingProperties || updatingPricing;
    const loading = loadingProperties || loadingPricing;
    const intraAsset = flowStore.isIntraAsset(properties);
    const currency = project && project.currency;

    return (
      <React.Fragment>
        <div className={classes.root}>
          <Grid container spacing={24}>

            <Grid item xs={12}>
              <Typography variant="body1">Filling out the grid below will translate your business flows into financial statements.</Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="display1"><FormattedMessage id="flows.common.unitPrice.label" /></Typography>
              <Typography variant="body1">How much will it cost?</Typography>
              <TextField
                type="number"
                margin="none"
                helperText={unitPriceError}
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  startAdornment: <InputAdornment position="start" disableTypography><Currency currency={currency} /></InputAdornment>
                }}
                error={!!unitPriceError}
                value={String(properties.unitPrice) || ''}
                onChange={this.onChange('unitPrice')}
              />
            </Grid>
            {intraAsset &&
            <Grid item xs={12}>
              <Typography variant="display1"><FormattedMessage id="flows.common.assetUsefulLife.label"/></Typography>
              <Typography variant="body1">The estimated lifespan this asset is considered useable before its value is fully depreciated.</Typography>
              <TextField
                type="number"
                margin="none"
                helperText={assetUsefulLifeError}
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  endAdornment: <InputAdornment position="end" disableTypography><Typography variant="caption"><FormattedMessage id="flows.pricing.years.label"/></Typography></InputAdornment>
                }}
                error={!!assetUsefulLifeError}
                value={String(properties.assetUsefulLife) || ''}
                onChange={this.onChange('assetUsefulLife')}
              />
            </Grid>
            }
            <Grid item xs={12}>
              <Typography variant="display1">Pricing Structure</Typography>
              <Typography variant="body1">
                For each row, input amounts totaling the unit price above according to how your business operates.
                In most cases, be sure to start in month one.  The flow should be triggered by at least one of Cash, Recognition, Invoice.
              </Typography>
            </Grid>
            <Grid item xs={12}>

              <Table
                // binding to array properties
                rowGetter={this.rowGetter}
                rowCount={rowCount}
                rowHeight={40}
                headerHeight={26}
                enableCellSelect={true}
                onRowUpdated={this.onTableRowUpdated}
                getCellActions={this.getCellActions}
              >
                { this.getColumns() }
              </Table>

            </Grid>

            <Grid item xs={12} className={classes.actionBar}>
              <Button color="primary" onClick={this.onReset} className={classes.button} disabled={!isDirty}>
                <FormattedMessage id="common.actions.reset" />
              </Button>
              <Button variant="contained" color="primary" onClick={this.onSave} className={classes.button} disabled={!isDirty}>
                {!updating ? <FormattedMessage id="common.actions.save" /> : <CircularProgress color="inherit" size={24} className={classes.buttonProgress} />}
              </Button>
              {/*<Button color="primary" onClick={this.onSave} className={classes.button} disabled={!isDirty}>*/}
              {/*{!updating ? (<FormattedMessage id="common.actions.saveContinue" defaultMessage="Save & Continue" />) : <CircularProgress size={24} className={classes.buttonProgress} />}*/}
              {/*</Button>*/}
            </Grid>

          </Grid>

          { loading &&
          <CircularProgress color="inherit" className={classes.buttonProgress} />
          }

          <Menu
            getContentAnchorEl={null}
            anchorOrigin={{ horizontal: 'right', vertical: -4 }}
            TransitionComponent={Fade}
            anchorEl={this.props.viewStore.flowPricingContextMenuEl}
            open={this.props.viewStore.isFlowPricingContextMenuShown}
            onClose={this.props.viewStore.toggleFlowPricingContextMenu}
          >
            <MenuItem onClick={this.onShowAutofill}>Auto-fill...</MenuItem>
            <Divider/>
            <MenuItem onClick={this.onClearRowValues}>Clear row</MenuItem>
          </Menu>

          <Menu
            getContentAnchorEl={null}
            anchorOrigin={{ horizontal: 'right', vertical: -4 }}
            TransitionComponent={Fade}
            anchorEl={this.props.viewStore.flowPricingYearsMenuEl}
            open={this.props.viewStore.isFlowPricingYearsMenuShown}
            onClose={this.props.viewStore.toggleFlowPricingYearsMenu}
            PaperProps={{
              style: {
                maxHeight: 48 * 5,
                width: 90
              }
            }}
          >
            <MenuItem key={1} onClick={this.onSelectYear(1)}><FormattedMessage id="flows.pricing.years.unit" values={{ count: 1 }}/></MenuItem>
            <MenuItem key={2} onClick={this.onSelectYear(2)}><FormattedMessage id="flows.pricing.years.unit" values={{ count: 2 }}/></MenuItem>
            <MenuItem key={5} onClick={this.onSelectYear(5)}><FormattedMessage id="flows.pricing.years.unit" values={{ count: 5 }}/></MenuItem>
            <MenuItem key={10} onClick={this.onSelectYear(10)}><FormattedMessage id="flows.pricing.years.unit" values={{ count: 10 }}/></MenuItem>
            <MenuItem key={15} onClick={this.onSelectYear(15)}><FormattedMessage id="flows.pricing.years.unit" values={{ count: 15 }}/></MenuItem>
            <MenuItem key={20} onClick={this.onSelectYear(20)}><FormattedMessage id="flows.pricing.years.unit" values={{ count: 20 }}/></MenuItem>
            <MenuItem key={25} onClick={this.onSelectYear(25)}><FormattedMessage id="flows.pricing.years.unit" values={{ count: 25 }}/></MenuItem>
            <MenuItem key={30} onClick={this.onSelectYear(30)}><FormattedMessage id="flows.pricing.years.unit" values={{ count: 30 }}/></MenuItem>
          </Menu>

          <AutofillPricingDialog
            open={this.props.viewStore.isAutofillPricingDialogShown}
            totalAmount={properties.unitPrice}
            onClose={this.props.viewStore.toggleAutofillPricingDialog}
            onConfirm={this.onApplyPricingSchedule}
          />

        </div>
        <Divider/>
      </React.Fragment>
    );
  }

}

FlowPricing.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string
};

export default compose(
  withStyles(styles),
  injectIntl
)(FlowPricing);


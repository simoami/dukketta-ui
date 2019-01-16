import React                  from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { copy }               from 'core/helpers/common';

// Components
import { FormattedMessage, injectIntl } from 'react-intl';
import CircularProgress                 from '@material-ui/core/CircularProgress';
import Grid                             from '@material-ui/core/Grid';
import Button                           from '@material-ui/core/Button';
import Typography                       from '@material-ui/core/Typography';
import TextField                        from '@material-ui/core/TextField';
import InputAdornment                   from '@material-ui/core/InputAdornment';
import HelpIcon                         from 'components/HelpIcon';
// import Currency                         from 'components/Currency';
import Toolbar                          from '@material-ui/core/Toolbar';
import Chip                             from '@material-ui/core/Chip';
import FormControlLabel                 from '@material-ui/core/FormControlLabel';
import Switch                           from '@material-ui/core/Switch';
import Card                             from '@material-ui/core/Card';
import CardContent                      from '@material-ui/core/CardContent';
import GrowthTable                      from './components/GrowthTable';
import PricingTable                     from './components/PricingTable';
import Seasonality                      from './components/Seasonality';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2
  }),
  actionBar: {
    marginTop: theme.spacing.unit
  },
  button: {
    marginRight: theme.spacing.unit
  },
  tooltip: {
    maxWidth: 300
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  },
  cellActionIcon: {
    width: 20,
    height: 20
  },
  view: {
    // maxWidth: 768,
    margin: 'auto'
  },
  viewBody: {
    paddingTop: theme.spacing.unit * 3,
    position: 'relative',
    boxSizing: 'border-box'
  }
});

const mapStateToProps = stores => ({
  pricing: stores.flowPricingStore.viewModel,
  forecasting: stores.flowForecastingStore.viewModel,
  viewStore: stores.viewStore,
  properties: stores.flowStore.viewModel,
  loadingProperties: stores.flowStore.loading,
  loadingPricing: stores.flowPricingStore.loading,
  loadingGrowth: stores.flowForecastingStore.loading,
  updatingProperties: stores.flowStore.updating,
  updatingPricing: stores.flowPricingStore.updating,
  updatingForecasting: stores.flowForecastingStore.updating,
  flowStore: stores.flowStore,
  flowPricingStore: stores.flowPricingStore,
  flowForecastingStore: stores.flowForecastingStore
});

@inject(mapStateToProps)
@observer
class FlowPricing extends React.Component {

  state = {
    viewType: 'yearly',
    fixedGrowth: false,
    showSeasonality: false,
    assetUsefulLife: null
  };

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
    this.props.forecasting.reset();
  }


  loadData = (id) => {

    this.props.flowPricingStore.getByFlowId(id);
    this.props.flowForecastingStore.getByFlowId(id);
  };

  onToggleEditSeasonality = () => {
    this.setState(({ showSeasonality}) => {
      return { showSeasonality: !showSeasonality};
    })
  };

  onPricingUpdated = (data, key, dataIndex) => {

    const { pricing, flowPricingStore, flowForecastingStore } = this.props;
    const { fixedGrowth } = this.state;
    const rowData = [...pricing[key]]; // copy existing row data
    rowData[dataIndex] = data.value; // change cell data in row.
    // replace entire row for record to be marked as dirty
    flowPricingStore.setPricingElement(key, rowData);
    const unitPrice = flowPricingStore.cashTotal;
    if (unitPrice > 0 || !fixedGrowth) {
      // don't pass zero unit when growth is to be maintained
      // because it would reset everything to zero and lose the growth profile
      flowForecastingStore.setGrowthValue('priceGrowthValues', 0, unitPrice, fixedGrowth);
    }
  };

  onGrowthUpdated = (data, growthKey, dataIndex) => {

    const { flowForecastingStore } = this.props;
    const growthFullKey = `${growthKey}Values`;
    // replace entire row for record to be marked as dirty
    flowForecastingStore.setGrowthValue(growthFullKey, dataIndex, data.value, this.state.fixedGrowth);
  };

  onChange = name => event => {

    let { target: { value } } = event;
    if (name === 'unitPrice' || name === 'assetUsefulLife') {
      value = parseFloat(value) || value || '';
      this.props.properties[name] = value;
      this.isValid(name, value)
    } else if(name === 'fixedGrowth') {
      this.setState(({ fixedGrowth}) => {
        return { fixedGrowth: !fixedGrowth };
      });
    }
  };

  isValid = (name, value) => {

    let assetUsefulLifeError;

    if (name === 'assetUsefulLife') {
      if (!String(value).length) {
        assetUsefulLifeError = 'Useful Life is required';
      }
      if (value < 0) {
        assetUsefulLifeError = 'Value must be positive';
      }
    }
    this.setState({ assetUsefulLifeError });
    return !assetUsefulLifeError;
  };

  onSave = () => {

    const { properties, pricing, forecasting, match, flowStore, flowPricingStore, flowForecastingStore } = this.props;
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
    if (forecasting.isDirty) {

      forecasting.submit();
      flowForecastingStore.updateByFlowId(flowId, forecasting.model);
    }
  };

  onReset = () => {

    this.props.properties.reset();
    this.props.pricing.reset();
    this.props.forecasting.reset();
  };

  render() {

    const { viewType, showSeasonality, fixedGrowth, assetUsefulLifeError } = this.state;

    const {
      classes,
      flowId,
      properties,
      pricing,
      forecasting,
      loadingProperties,
      loadingPricing,
      loadingGrowth,
      updatingProperties,
      updatingPricing,
      updatingForecasting,
      flowStore
    } = this.props;

    const isDirty = properties.isDirty || pricing.isDirty || forecasting.isDirty;
    const updating = updatingProperties || updatingPricing || updatingForecasting;
    const loading = loadingProperties || loadingPricing || loadingGrowth;
    const fixedAsset = flowStore.isFixedAsset(properties);

    return (
      <React.Fragment>
        <div className={classes.root}>
          <Card className={classes.view}>
            <CardContent className={classes.viewBody}>
              <Grid container spacing={24}>
                <Grid item xs={12}>
                  <Typography variant="body1">Filling out the grid below will translate your business flows into financial statements.</Typography>
                </Grid>

                {fixedAsset &&
                <Grid item xs={12}>
                  <Typography variant="subtitle1"><FormattedMessage id="flows.common.assetUsefulLife.label"/></Typography>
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
                  <Typography variant="subtitle1">
                    <FormattedMessage id="flows.pricing.title" />
                    <HelpIcon placement="right" text="Description tbd." />
                  </Typography>
                  <Typography variant="body1">
                    Define the pricing schedule for a single unit represented by this flow. All totals should be equal
                  </Typography>
                </Grid>
                <Grid item xs={12}>

                  <PricingTable
                    fixedGrowth={fixedGrowth}
                    onRowUpdated={this.onPricingUpdated}
                  />

                </Grid>

                <Grid item xs={12}>
                  <Toolbar disableGutters>
                    <Typography variant="subtitle1">
                      <FormattedMessage id="flows.forecasting.title" />
                      <HelpIcon placement="right" text="Description tbd." />
                    </Typography>
                    <div style={{flex: 1}} />

                    <FormControlLabel
                      control={
                        <Switch
                          checked={fixedGrowth}
                          onChange={this.onChange('fixedGrowth')}
                          value={true}
                          // color="primary"
                        />
                      }
                      label="Preserve growth on change"
                    />
                    <Chip
                      label="Edit Seasonality"
                      variant={'outlined'}
                      color={'default'}
                      className={classes.toolbarButton}
                      onClick={this.onToggleEditSeasonality} />
                  </Toolbar>

                  <Seasonality flowId={flowId} open={showSeasonality} onClose={this.onToggleEditSeasonality} />

                  <GrowthTable
                    viewType={viewType}
                    fixedGrowth={fixedGrowth}
                    onRowUpdated={this.onGrowthUpdated}
                  />

                </Grid>

                <Grid item xs={12} className={classes.actionBar}>
                  <Button color="primary" onClick={this.onReset} className={classes.button} disabled={!isDirty}>
                    <FormattedMessage id="common.actions.reset" />
                  </Button>
                  <Button variant="contained" color="primary" onClick={this.onSave} className={classes.button} disabled={!isDirty}>
                    {!updating ? <FormattedMessage id="common.actions.save" /> : <CircularProgress color="inherit" size={24} className={classes.buttonProgress} />}
                  </Button>
                </Grid>
              </Grid>

              { loading &&
              <CircularProgress color="inherit" className={classes.buttonProgress} />
              }
            </CardContent>
          </Card>

        </div>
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

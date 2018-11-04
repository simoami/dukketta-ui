import React                  from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';

// Components
import { FormattedMessage, injectIntl } from 'react-intl';
import Typography                       from '@material-ui/core/Typography';
import Button                           from '@material-ui/core/Button';
import CircularProgress                 from '@material-ui/core/CircularProgress';
import Grid                             from '@material-ui/core/Grid';
import TextField                        from '@material-ui/core/TextField';
import Divider                          from '@material-ui/core/Divider';
import HelpIcon                         from 'components/HelpIcon';
import PriceGrowth                      from './components/PriceGrowth';
import QuantityGrowth                   from './components/QuantityGrowth';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
    backgroundColor: theme.palette.common.white
  }),
  button: {
    marginRight: theme.spacing.unit
  },
  tableToolbar: {
    background: theme.standards.colors.gray[200]
  }
});

const mapStateToProps = stores => ({
  forecasting: stores.flowForecastingStore.viewModel,
  viewStore: stores.viewStore,
  properties: stores.flowStore.viewModel,
  updatingProperties: stores.flowStore.updating,
  updatingForecasting: stores.flowForecastingStore.updating,
  flowStore: stores.flowStore,
  flowForecastingStore: stores.flowForecastingStore
});

@inject(mapStateToProps)
@observer
class FlowForecasting extends React.Component {

  state = {
    viewType: 'yearly',
    initialQuantityError: null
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
    this.props.forecasting.reset();
  }

  loadData = (id) => {

    this.props.flowForecastingStore.getByFlowId(id);
  };

  onChange = name => event => {

    let { target: { value } } = event;
    const { flowForecastingStore, properties } = this.props;

    if (name === 'initialQuantity') {
      value = parseInt(value, 10) || value || '';
      properties[name] = value;
      flowForecastingStore.regenerateValues(properties.unitPrice, properties.initialQuantity);
    }
    this.isValid(name, value);
  };

  isValid = (name, value) => {

    let initialQuantityError;

    if (name === 'initialQuantity') {
      if (!String(value).length) {
        initialQuantityError = 'initial Quantity is required';
      }
      if (value < 0) {
        initialQuantityError = 'Value must be positive';
      }
    }
    this.setState({ initialQuantityError });
    return !initialQuantityError;
  };

  onEditSeasonality() {

  }

  onGrowthUpdated = (data, growthKey, dataIndex) => {

    const { forecasting, flowForecastingStore, properties: { unitPrice, initialQuantity } } = this.props;
    const rowValues = forecasting[`${growthKey}Values`].toJSON(); // copy existing row data
    const rowTypes = forecasting[`${growthKey}Type`].toJSON(); // copy existing row data
    rowValues[dataIndex] = data.value; // change cell data in row.
    rowTypes[dataIndex] = data.type;
    // replace entire row for record to be marked as dirty
    forecasting[`${growthKey}Values`] = rowValues;
    forecasting[`${growthKey}Type`] = rowTypes;
    flowForecastingStore.regenerateValues(unitPrice, initialQuantity);
  };

  onSave = () => {

    const { forecasting, properties, match, flowStore, flowForecastingStore } = this.props;
    const flowId = match.params.flowId;

    if (properties.isDirty) {

      properties.submit();
      flowStore.updateById(flowId, properties.model);
    }
    if (forecasting.isDirty) {

      forecasting.submit();
      flowForecastingStore.updateByFlowId(flowId, forecasting.model);
    }
  };


  onReset = () => {

    this.props.properties.reset();
    this.props.forecasting.reset();
  };

  render() {

    const { initialQuantityError, viewType } = this.state;
    const { classes, forecasting, properties, updatingProperties, updatingPricing } = this.props;

    const isDirty = forecasting.isDirty || properties.isDirty;
    const updating = updatingProperties || updatingPricing;

    return (
      <React.Fragment>
        <div className={classes.root}>
          <Grid container spacing={24}>

            <Grid item xs={12}>
              <Typography variant="body1">Filling out the grid below will translate your business flows into financial statements.</Typography>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="display1"><FormattedMessage id="flows.common.initialQuantity.label" /></Typography>
              <Typography variant="body1">Specify the starting quantity on the first year.</Typography>
              <TextField
                type="number"
                margin="none"
                helperText={initialQuantityError}
                error={!!initialQuantityError}
                value={String(properties.initialQuantity) || ''}
                onChange={this.onChange('initialQuantity')}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="display1">
                <FormattedMessage id="flows.forecasting.priceTrend.title" />
                <HelpIcon placement="right" text="Description tbd." />
              </Typography>

              <PriceGrowth
                viewType={viewType}
                onRowUpdated={this.onGrowthUpdated}
                getCellActions={this.getCellActions}
              />

            </Grid>

            <Grid item xs={12}>
              <Typography variant="display1">
                <FormattedMessage id="flows.forecasting.quantityTrend.title" />
                <HelpIcon placement="right" text="Description tbd." />
              </Typography>

              {/*<div className={classes.tableToolbar}>*/}
                {/*<Button color="primary" onClick={this.onEditSeasonality} className={classes.button}>Edit Seasonality</Button>*/}
              {/*</div>*/}

              <QuantityGrowth
                viewType={viewType}
                onRowUpdated={this.onGrowthUpdated}
                getCellActions={this.getCellActions}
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
        </div>
        <Divider/>
      </React.Fragment>

    );
  }

      }
FlowForecasting.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string
};

export default compose(
  withStyles(styles),
  injectIntl
)(FlowForecasting);

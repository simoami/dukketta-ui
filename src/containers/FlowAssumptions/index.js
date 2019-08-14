import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'recompose';
import { inject, Observer } from 'mobx-react';
import { makeStyles } from '@material-ui/styles';
import { sumList, toJson } from 'core/helpers/common';
import { Formik, Form } from 'formik';
import { FlowSchema } from 'core/helpers/validations';
import update from 'immutability-helper';

// Components
import { FormattedMessage, injectIntl } from 'react-intl';
import CircularProgress from '@material-ui/core/CircularProgress';
import Grid from '@material-ui/core/Grid';
import Button from '@material-ui/core/Button';
import Typography from '@material-ui/core/Typography';
import HelpIcon from 'components/HelpIcon';
// import Currency                         from 'components/Currency';
import Toolbar from '@material-ui/core/Toolbar';
import Chip from '@material-ui/core/Chip';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Switch from 'components/Switch';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import GrowthTable from './components/GrowthTable';
import PricingTable from './components/PricingTable';
import Seasonality from './components/Seasonality';
import LoanForm from './components/LoanForm';

const useStyles = makeStyles(theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(2)
  }),
  actionBar: {
    marginTop: theme.spacing(1)
  },
  button: {
    marginRight: theme.spacing(1)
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
    paddingTop: theme.spacing(3),
    position: 'relative',
    boxSizing: 'border-box'
  }
}));

const mapStateToProps = stores => ({
  flow: stores.flowStore.item,
  loading: stores.flowStore.loading,
  flowStore: stores.flowStore,
  flowPricingStore: stores.flowPricingStore,
  flowForecastingStore: stores.flowForecastingStore
});

const isLoan = flow => flow && flow.type === 'loan';

const FlowAssumptions = ({
  flowId,
  flow,
  loading,
  flowStore,
  flowForecastingStore
}) => {
  const [viewType] = useState('yearly');
  const [preserveGrowth, setPreserveGrowth] = useState(false);
  const [showSeasonality, setShowSeasonality] = useState(false);
  const classes = useStyles();

  const onToggleEditSeasonality = () => {
    setShowSeasonality(!showSeasonality);
  };

  const onPricingUpdated = ({ values, setFieldValue }) => ({ pricing }) => {
    // the pricing object has already been updated by the caller at this point
    // All we need to do here is sync up the forecast table to reflect the total cash pricing
    const unitPrice = sumList(pricing.cash);
    if (unitPrice > 0 || !preserveGrowth) {
      // don't pass zero unit when growth is to be maintained
      // because it would reset all values to zero and lose the growth profile
      const forecast = update(values.forecast, {
        price: {
          $set: flowForecastingStore.applyGrowth(
            values.forecast.price,
            0,
            unitPrice,
            preserveGrowth
          )
        }
      });
      setFieldValue('forecast', flowForecastingStore.adjustLength(forecast));
    }
  };

  const onGrowthUpdated = ({ values, setFieldValue }) => (
    data,
    growthKey,
    dataIndex
  ) => {
    const forecast = update(values.forecast, {
      [growthKey]: {
        $set: flowForecastingStore.applyGrowth(
          values.forecast[growthKey],
          dataIndex,
          data.value,
          preserveGrowth
        )
      }
    });
    setFieldValue('forecast', flowForecastingStore.adjustLength(forecast));
  };

  const onSubmit = (values, { setSubmitting, resetForm }) => {
    const update = {
      ...values
    };
    if (values.type === 'loan') {
      const loanTerm =
        values.loanData.loanTermYears * 12 + values.loanData.loanTermMonths;
      update.loanData = {
        ...values.loanData,
        loanTerm
      };
      delete update.loanData.loanTermYears;
      delete update.loanData.loanTermMonths;
    }

    flowStore
      .updateById(values.id, update)
      .then(() => flowStore.getById(values.id))
      .finally(() => {
        resetForm(values);
        setSubmitting(false);
      });
  };

  // const capitalizedAsset = flowStore.isCapitalizedAsset(flow);

  if (!flow) {
    return loading ? (
      <CircularProgress color="inherit" className={classes.buttonProgress} />
    ) : null;
  }

  const initialValues = toJson(flow);
  const loanData = initialValues.loanData || {};
  const loanTermYears = Math.floor(loanData.loanTerm / 12);
  const loanTermMonths = loanData.loanTerm - loanTermYears * 12;
  loanData.loanTermYears = loanTermYears;
  loanData.loanTermMonths = loanTermMonths;

  return (
    <Observer>
      {() => (
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={FlowSchema}
          onSubmit={onSubmit}
        >
          {({
            values,
            dirty,
            isValid,
            isSubmitting,
            handleReset,
            setFieldValue
          }) => (
            <Form>
              <div className={classes.root}>
                <Card className={classes.view}>
                  <CardContent className={classes.viewBody}>
                    <Grid container spacing={3}>
                      <Grid item xs={12}>
                        <Typography variant="body1">
                          Filling out the grid below will translate your
                          business flows into financial statements.
                        </Typography>
                      </Grid>

                      {/* {capitalizedAsset &&
                        <Grid item xs={12}>
                          <Typography variant="subtitle1"><FormattedMessage id="flows.common.assetUsefulLife.label" /></Typography>
                          <Typography variant="body1">The estimated lifespan this asset is considered useable before its value is fully depreciated.</Typography>
                          <TextField
                            type="number"
                            margin="none"
                            InputLabelProps={{ shrink: true }}
                            InputProps={{
                              endAdornment: <InputAdornment position="end" disableTypography><Typography variant="caption"><FormattedMessage id="flows.pricing.years.label" /></Typography></InputAdornment>
                            }}
                            value={String(flow.assetUsefulLife) || ''}
                            onChange={onChange('assetUsefulLife')}
                          />
                        </Grid>
                      } */}
                      {isLoan(values) && (
                        <Grid item xs={12}>
                          <LoanForm values={values} />
                        </Grid>
                      )}

                      {!isLoan(values) && (
                        <>
                          <Grid item xs={12}>
                            <Typography variant="subtitle1">
                              <FormattedMessage id="flows.pricing.title" />
                              <HelpIcon
                                placement="right"
                                text="Description tbd."
                              />
                            </Typography>
                            <Typography variant="body1">
                              Define the pricing schedule for a single unit
                              represented by this flow. All totals should be
                              equal
                            </Typography>
                          </Grid>
                          <Grid item xs={12}>
                            <PricingTable
                              values={values}
                              preserveGrowth={preserveGrowth}
                              setFieldValue={setFieldValue}
                              onRowUpdated={onPricingUpdated({
                                values,
                                setFieldValue
                              })}
                            />
                          </Grid>
                        </>
                      )}

                      <Grid item xs={12}>
                        <Toolbar disableGutters>
                          <Typography variant="subtitle1">
                            <FormattedMessage id="flows.forecasting.title" />
                            <HelpIcon
                              placement="right"
                              text="Description tbd."
                            />
                          </Typography>
                          <div style={{ flex: 1 }} />

                          <FormControlLabel
                            control={
                              <Switch
                                checked={preserveGrowth}
                                onChange={(e, v) => setPreserveGrowth(v)}
                                value={true}
                              />
                            }
                            label="Preserve growth on change"
                          />
                          <Chip
                            label="Edit Seasonality"
                            variant={'outlined'}
                            color={'default'}
                            className={classes.toolbarButton}
                            onClick={onToggleEditSeasonality}
                          />
                        </Toolbar>

                        <Seasonality
                          flowId={flowId}
                          open={showSeasonality}
                          onClose={onToggleEditSeasonality}
                        />

                        <GrowthTable
                          values={values}
                          viewType={viewType}
                          preserveGrowth={preserveGrowth}
                          setFieldValue={setFieldValue}
                          onRowUpdated={onGrowthUpdated({
                            values,
                            setFieldValue
                          })}
                        />
                      </Grid>

                      <Grid item xs={12} className={classes.actionBar}>
                        <Button
                          color="primary"
                          onClick={handleReset}
                          className={classes.button}
                          disabled={!dirty || isSubmitting}
                        >
                          <FormattedMessage id="common.actions.reset" />
                        </Button>
                        <Button
                          type="submit"
                          variant="contained"
                          color="primary"
                          className={classes.button}
                          disabled={!isValid || !dirty || isSubmitting}
                        >
                          {!isSubmitting ? (
                            <FormattedMessage id="common.actions.save" />
                          ) : (
                            <CircularProgress
                              color="inherit"
                              size={24}
                              className={classes.buttonProgress}
                            />
                          )}
                        </Button>
                      </Grid>
                    </Grid>

                    {loading && (
                      <CircularProgress
                        color="inherit"
                        className={classes.buttonProgress}
                      />
                    )}
                  </CardContent>
                </Card>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </Observer>
  );
};

FlowAssumptions.propTypes = {
  flowId: PropTypes.string
};

export default compose(
  inject(mapStateToProps),
  injectIntl
)(FlowAssumptions);

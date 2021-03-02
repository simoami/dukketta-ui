import React, { useState, useMemo, useCallback, useEffect } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import { sumList, toJson } from 'core/helpers/common'
import { Formik, Form } from 'formik'
import { FlowSchema } from 'core/helpers/validations'
import update from 'immutability-helper'
// Components
import { Trans } from 'react-i18next'
import Button from 'components/Button'
// import Currency                         from 'components/Currency';
import FormControlLabel from '@material-ui/core/FormControlLabel'
import Switch from 'components/Switch'
import { Panel, PanelHeader, PanelItem, PanelAlert } from 'components/Panel'
import Loader from 'components/Loader'
import GrowthTable from './components/GrowthTable'
import PricingTable from './components/PricingTable'
import { Seasonality, SeasonalityChart } from './components/Seasonality'
import LoanForm from './components/LoanForm'

const useStyles = makeStyles(theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(2),
  }),
  actionBar: {
    marginTop: theme.spacing(1),
  },
  button: {
    marginRight: theme.spacing(1),
  },
  tooltip: {
    maxWidth: 300,
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12,
  },
  cellActionIcon: {
    width: 20,
    height: 20,
  },
  view: {
    // maxWidth: 768,
    margin: 'auto',
  },
  viewBody: {
    paddingTop: theme.spacing(3),
    position: 'relative',
    boxSizing: 'border-box',
  },
  growthModeLabel: {
    ...theme.typography.body2,
  },
}))

const isLoan = flow => flow && flow.type === 'loan'

const FlowAssumptions = ({
  flowId,
  flow,
  getFlowById,
  updateFlowById,
  findEntities,
  getProjectById,
  applyGrowth,
  adjustLength,
}) => {
  const classes = useStyles()
  const [loading, setLoading] = useState('')
  const [viewType] = useState('yearly')
  const [preserveGrowth, setPreserveGrowth] = useState(false)
  // const capitalizedAsset = flowStore.isCapitalizedAsset(flow);
  const initialValues = useMemo(() => flow ? FlowSchema().cast(toJson(flow)) : null, [flow])
  const loanData = (initialValues && initialValues.loanData) || {}
  const loanTermYears = typeof loanData.loanTerm === 'number' ? Math.floor(loanData.loanTerm / 12) : 0
  const loanTermMonths = typeof loanData.loanTerm === 'number' ? loanData.loanTerm - loanTermYears * 12 : 0
  loanData.loanTermYears = loanTermYears
  loanData.loanTermMonths = loanTermMonths

  const handlePricingUpdated = useCallback(({ values, setFieldValue }) => ({ pricing }) => {
    // the pricing object has already been updated by the caller at this point
    // All we need to do here is sync up the forecast table to reflect the total cash pricing
    const unitPrice = sumList(pricing.cash)
    if (unitPrice > 0 || !preserveGrowth) {
      // don't pass zero unit when growth is to be maintained
      // because it would reset all values to zero and lose the growth profile
      const forecast = update(values.forecast, {
        price: {
          $set: applyGrowth(values.forecast.price, 0, unitPrice, preserveGrowth),
        },
      })
      setFieldValue('forecast', adjustLength(forecast))
    }
  }, [adjustLength, applyGrowth, preserveGrowth])

  const handleGrowthUpdated = useCallback(({ values, setFieldValue }) => (
    data,
    growthKey,
    dataIndex
  ) => {
    const forecast = update(values.forecast, {
      [growthKey]: {
        $set: applyGrowth(
          values.forecast[growthKey],
          dataIndex,
          data.value,
          preserveGrowth
        ),
      },
    })
    setFieldValue('forecast', adjustLength(forecast))
  }, [adjustLength, applyGrowth, preserveGrowth])

  const handleSubmit = useCallback(async (values, { setSubmitting, resetForm }) => {
    const update = {
      ...values,
    }
    delete update.id
    delete update.group
    if (values.type === 'loan') {
      const loanTerm =
        values.loanData.loanTermYears * 12 + values.loanData.loanTermMonths
      update.loanData = {
        ...values.loanData,
        loanTerm,
      }
      delete update.loanData.loanTermYears
      delete update.loanData.loanTermMonths
    }
    try {
      setLoading('Saving Flow')
      await updateFlowById(values.id, update)
      resetForm(values)
      await getFlowById(values.id)
    } finally {
      setLoading('')
      setSubmitting(false)
    }
  }, [getFlowById, updateFlowById])

  const loadData = useCallback(async id => {
    try {
      const { flow } = await getFlowById(id)
      // if (
      //   projectId !== item.group.entity.projectId
      // ) {
      // getProjectById(item.group.entity.projectId)
      findEntities(flow?.group.entity.projectId)
      getProjectById(flow?.group.entity.projectId)
      // }
    } catch (err) {
      console.error(err)
      // setError(err)
    }
  }, [findEntities, getFlowById, getProjectById])

  useEffect(() => {
    loadData(flowId)
  }, [flowId, loadData])

  return (
    <Observer>
      {() => (
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={FlowSchema()}
          onSubmit={handleSubmit}
        >
          {
            ({
              values,
              errors,
              dirty,
              isValid,
              isSubmitting,
              handleReset,
              setFieldValue,
              setFieldTouched,
            }) => (
              <Form>
                <div className={classes.root}>
                  {loading && <Loader content={loading} backdrop />}
                  {/* <Typography variant="body1" paragraph>
                      Filling out the grid below will translate your
                      business flows into financial statements.
                  </Typography> */}

                  {isLoan(values) && (
                    <Panel variant="outlined">
                      <PanelHeader title={<Trans i18nKey="flows.loanForm.title" />} help={<Trans i18nKey="flows.loanForm.description" />} />
                      <PanelItem>
                        <LoanForm values={values} errors={errors} />
                      </PanelItem>
                    </Panel>
                  )}

                  {!isLoan(values) && (
                    <Panel variant="outlined">
                      <PanelHeader title={<Trans i18nKey="flows.pricing.title" />} />
                      <PanelAlert type="info">
                        Define the pricing schedule for a single unit.
                      </PanelAlert>
                      <PanelItem disablePadding>
                        {values && values.pricing && (
                          <PricingTable
                            values={values}
                            preserveGrowth={preserveGrowth}
                            setFieldValue={setFieldValue}
                            onRowUpdated={handlePricingUpdated({
                              values,
                              setFieldValue,
                            })}
                          />
                        )}
                      </PanelItem>
                    </Panel>
                  )}

                  <Panel variant="outlined">
                    <PanelHeader title={<Trans i18nKey="flows.assumptions.forecating" />} hasButtons>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={preserveGrowth}
                            onChange={(e, v) => setPreserveGrowth(v)}
                            value
                          />
                        }
                        classes={{ label: classes.growthModeLabel }}
                        label="Preserve growth on change"
                      />
                    </PanelHeader>
                    <PanelAlert type="info">
                      Select from different parameters you wish to forecast.
                      You can either enter a percentage like +3% increase or -1% decrease relative to the prior period or a fixed total.
                    </PanelAlert>
                    <PanelItem disablePadding>
                      {values && values.forecast && (
                        <GrowthTable
                          values={values}
                          viewType={viewType}
                          preserveGrowth={preserveGrowth}
                          setFieldValue={setFieldValue}
                          rowsToDisplay={[
                            { key: 'price', name: 'Price' },
                            { key: 'quantity', name: 'Quantity' },
                          ]}
                          onRowUpdated={handleGrowthUpdated({
                            values,
                            setFieldValue,
                          })}
                        />
                      )}
                    </PanelItem>
                  </Panel>

                  <Panel variant="outlined">
                    <PanelHeader title="Seasonality" hasButtons>
                      <SeasonalityChart data={(values && values.seasonality) || []} />
                    </PanelHeader>
                    <PanelAlert type="info">
                      Configure the monthly seasonality for up to 5 years. Each row must
                      sum up to 100%. The last row applies to subsequent years.
                    </PanelAlert>
                    <PanelItem disablePadding>
                      <Seasonality
                        flowId={flowId}
                        error={errors.seasonality}
                        values={values}
                        setFieldValue={setFieldValue}
                        setFieldTouched={setFieldTouched}
                      />
                    </PanelItem>
                  </Panel>
                  <div className={classes.actionBar}>
                    <Button
                      color="primary"
                      onClick={handleReset}
                      className={classes.button}
                      disabled={!dirty || isSubmitting}
                    >
                      <Trans i18nKey="common.actions.reset" />
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      className={classes.button}
                      busy={isSubmitting}
                      disabled={!isValid || !dirty}
                    >
                      <Trans i18nKey="common.actions.save" />
                    </Button>
                  </div>

                </div>
              </Form>
            )
          }
        </Formik>
      )}
    </Observer>
  )
}

FlowAssumptions.propTypes = {
  flowId: PropTypes.string,
  flow: PropTypes.object,
  getFlowById: PropTypes.func.isRequired,
  updateFlowById: PropTypes.func.isRequired,
  findEntities: PropTypes.func.isRequired,
  getProjectById: PropTypes.func.isRequired,
  applyGrowth: PropTypes.func.isRequired,
  adjustLength: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  flow: stores.flowStore.item,
  getFlowById: stores.flowStore.getById,
  updateFlowById: stores.flowStore.updateById,
  findEntities: stores.entityStore.getAllByProjectId,
  getProjectById: stores.projectStore.getById,
  applyGrowth: stores.flowForecastingStore.applyGrowth,
  adjustLength: stores.flowForecastingStore.adjustLength,
})

export default compose(
  inject(mapStateToProps),
)(FlowAssumptions)

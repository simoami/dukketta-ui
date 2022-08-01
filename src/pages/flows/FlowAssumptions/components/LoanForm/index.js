import React, { useState, useEffect, useCallback } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { injectIntl } from 'react-intl'
import { inject, Observer } from 'mobx-react'
import { Field } from 'formik'
import { Trans } from 'react-i18next'
import { useDebounce } from 'react-use'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import Typography from '@material-ui/core/Typography'
import InputAdornment from '@material-ui/core/InputAdornment'
import MenuItem from '@material-ui/core/MenuItem'
import Collapse from '@material-ui/core/Collapse'
import { makeStyles } from '@material-ui/core/styles'
import Chip from '@material-ui/core/Chip'
import ExpandLessIcon from '@material-ui/icons/ExpandLess'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import FormControl from '@material-ui/core/FormControl'
import InputLabel from '@material-ui/core/InputLabel'
import FormGroup from '@material-ui/core/FormGroup'
import { fieldToTextField, fieldToSlider, fieldToCheckbox } from 'core/helpers/form'
import HelpIcon from 'components/HelpIcon'
import Slider from 'components/Slider'
import Switch from 'components/Switch'
import NotificationBar from 'components/NotificationBar'
import LoanPreview from './LoanPreview'

const MONTHS_IN_YEAR = 12

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    '& $textField:last-child, & $compositeField:last-child': {
      marginRight: 0,
    },
  },
  textField: {
    // marginRight: theme.spacing(3),
    // width: 200
  },
  inputLabel: {
    right: -10,
    whiteSpace: 'nowrap',
  },
  compositeField: {
    display: 'flex',
    // marginRight: theme.spacing(3),
    // width: 200,
    '& $textField': {
      width: 'auto',
      marginRight: theme.spacing(1),
    },
    '& $textField:last-child': {
      marginRight: 0,
    },
  },
  sectionTitle: {
    marginTop: theme.spacing(2),
  },
  advancedBlock: {
    marginTop: theme.spacing(1),
  },
  paper: {
    padding: theme.spacing(2),
    paddingBottom: 0,
  },
  slider: {
    width: 'calc(100% - 8px)',
    marginLeft: 4,
  },
  formControlLabel: {
    marginLeft: 0,
    width: '100%',
  },
  formControlSwitch: {
    marginLeft: -theme.spacing(1.5),
  },
}))
const paymentFrequencies = [
  { value: 12, label: 'Monthly' },
  { value: 6, label: 'Bi-Monthly' },
  { value: 4, label: 'Quarterly' },
  { value: 3, label: 'Every 4 Months' },
  { value: 2, label: 'Semi-Annually' },
  { value: 1, label: 'Annually' },
]

const compoundFrequencies = [
  { value: 0, label: 'No Compounding' },
  { value: 12, label: 'Monthly' },
  { value: 6, label: 'Bi-Monthly' },
  { value: 4, label: 'Quarterly' },
  { value: 3, label: 'Every 4 Months' },
  { value: 2, label: 'Semi-Annually' },
  { value: 1, label: 'Annually' },
]

const LoanForm = ({
  values,
  errors,
  intl,
  amortization,
  getAmortizationSchedule,
}) => {
  const classes = useStyles()
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [debouncedValues, setDebouncedValues] = useState(values)
  useDebounce(() => setDebouncedValues(values), 150, [values])

  const {
    loanType,
    loanAmount,
    interestRate,
    loanTermMonths,
    loanTermYears,
    paymentsPerYear,
    compoundFrequency,
    interestOnlyPeriod,
    finalAmount,
    extraPayment,
  } = debouncedValues.loanData

  const [interestOnlyValue, setInterestOnlyValue] = useState(interestOnlyPeriod)

  const toggleAdvancedOpen = useCallback(() => setAdvancedOpen(!advancedOpen), [advancedOpen])
  const loanTerm = loanTermMonths + loanTermYears * MONTHS_IN_YEAR
  const numberOfPayments =
    Math.ceil(loanTerm / MONTHS_IN_YEAR) * paymentsPerYear
  const interestOnlyMonths =
    (interestOnlyValue / paymentsPerYear) * MONTHS_IN_YEAR

  useEffect(() => {
    getAmortizationSchedule({
      loanType,
      loanAmount: loanAmount || 0,
      interestRate: interestRate || 0,
      paymentsPerYear: paymentsPerYear || 0,
      compoundFrequency: compoundFrequency || 0,
      interestOnlyPeriod: interestOnlyPeriod || 0,
      finalAmount: finalAmount || 0,
      extraPayment: extraPayment || 0,
      loanTerm: loanTerm,
    })
    setInterestOnlyValue(interestOnlyPeriod)
  }, [compoundFrequency, debouncedValues, extraPayment, finalAmount, getAmortizationSchedule, interestOnlyPeriod, interestRate, loanAmount, loanTerm, loanType, paymentsPerYear])

  return (
    <Observer>
      {() => (
        <>
          <NotificationBar
            type="error"
            disableGutters
            message={
              errors.loanData && Object.values(errors.loanData).join('. ')
            }
            effect="scale"
          />
          <Grid container spacing={3}>
            {/* <Grid item xs={12}>
              <Typography variant="h6">
                <Trans i18nKey="flows.loanForm.title" />
                <HelpIcon
                  placement="right"
                  text={<Trans i18nKey="flows.loanForm.description" />}
                />
              </Typography>
            </Grid> */}
            <Grid item xs={12} sm={3}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Field name="loanData.loanAmount">
                    {props => (
                      <TextField
                        className={classes.textField}
                        fullWidth
                        margin="none"
                        type="number"
                        label={
                          <>
                            <Trans i18nKey="flows.loanForm.amount" />
                            <HelpIcon
                              placement="right"
                              text={
                                <Trans i18nKey="flows.loanForm.amount.description" />
                              }
                            />
                          </>
                        }
                        placeholder={intl.formatMessage({
                          id: 'flows.loanForm.amount.placeholder',
                        })}
                        inputProps={{ min: 0, step: 'any' }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">$</InputAdornment>
                          ),
                        }}
                        InputLabelProps={{
                          className: classes.inputLabel,
                        }}
                        {...fieldToTextField(props)}
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12}>
                  <div className={classes.compositeField}>
                    <Field name="loanData.loanTermYears">
                      {props => (
                        <TextField
                          className={classes.textField}
                          fullWidth
                          margin="none"
                          type="number"
                          label={
                            <>
                              <Trans i18nKey="flows.loanForm.term" />
                              <HelpIcon
                                placement="right"
                                text={
                                  <Trans i18nKey="flows.loanForm.term.description" />
                                }
                              />
                            </>
                          }
                          placeholder={intl.formatMessage({
                            id: 'flows.loanForm.term.placeholder',
                          })}
                          inputProps={{ min: 0 }}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">Y</InputAdornment>
                            ),
                          }}
                          InputLabelProps={{
                            className: classes.inputLabel,
                          }}
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                    <Field name="loanData.loanTermMonths">
                      {props => (
                        <TextField
                          className={classes.textField}
                          fullWidth
                          margin="none"
                          type="number"
                          label=" "
                          inputProps={{ min: 0 }}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">M</InputAdornment>
                            ),
                          }}
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </div>
                </Grid>
                <Grid item xs={12}>
                  <Field name="loanData.interestRate">
                    {props => (
                      <TextField
                        className={classes.textField}
                        fullWidth
                        margin="none"
                        type="number"
                        label={
                          <>
                            <Trans i18nKey="flows.loanForm.interestRate" />
                            <HelpIcon
                              placement="right"
                              text={
                                <Trans i18nKey="flows.loanForm.interestRate.description" />
                              }
                            />
                          </>
                        }
                        placeholder={intl.formatMessage({
                          id: 'flows.loanForm.interestRate.placeholder',
                        })}
                        inputProps={{ min: 0, max: 100, step: 'any' }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">%</InputAdornment>
                          ),
                        }}
                        InputLabelProps={{
                          className: classes.inputLabel,
                        }}
                        {...fieldToTextField(props)}
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12}>
                  <Field name="loanData.paymentsPerYear">
                    {props => (
                      <TextField
                        fullWidth
                        margin="none"
                        select
                        label={
                          <Trans i18nKey="flows.loanForm.paymentsPerYear" />
                        }
                        placeholder={intl.formatMessage({
                          id: 'flows.loanForm.paymentsPerYear.placeholder',
                        })}
                        InputLabelProps={{
                          className: classes.inputLabel,
                        }}
                        {...fieldToTextField(props)}
                      >
                        {paymentFrequencies.map((f, i) => (
                          <MenuItem key={i + 1} value={f.value}>
                            {f.label}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  </Field>
                </Grid>
              </Grid>
              <Collapse in={advancedOpen} timeout="auto" unmountOnExit>
                <Grid container spacing={3} className={classes.advancedBlock}>
                  <Grid item xs={12}>
                    <Field name="loanData.compoundFrequency">
                      {props => (
                        <TextField
                          fullWidth
                          margin="none"
                          select
                          label={
                            <>
                              <Trans i18nKey="flows.loanForm.compoundFrequency" />
                              <HelpIcon
                                placement="right"
                                text={
                                  <Trans i18nKey="flows.loanForm.compoundFrequency.description" />
                                }
                              />
                            </>
                          }
                          placeholder={intl.formatMessage({
                            id: 'flows.loanForm.compoundFrequency.placeholder',
                          })}
                          InputLabelProps={{
                            className: classes.inputLabel,
                          }}
                          {...fieldToTextField(props)}
                        >
                          {compoundFrequencies.map((f, i) => (
                            <MenuItem key={i + 1} value={f.value}>
                              {f.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12}>
                    <Field name="loanData.extraPayment">
                      {props => (
                        <TextField
                          fullWidth
                          margin="none"
                          type="number"
                          label={
                            <Trans i18nKey="flows.loanForm.extraPayment" />
                          }
                          placeholder={intl.formatMessage({
                            id: 'flows.loanForm.extraPayment.placeholder',
                          })}
                          inputProps={{ min: 0, step: 'any' }}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">$</InputAdornment>
                            ),
                          }}
                          InputLabelProps={{
                            className: classes.inputLabel,
                          }}
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12}>
                    <Field name="loanData.interestOnlyPeriod">
                      {props => (
                        <FormControl fullWidth margin="none" component="fieldset">
                          <InputLabel shrink className={classes.inputLabel}>
                            <>
                              <Trans i18nKey="flows.loanForm.interestOnlyPayments" />
                              <HelpIcon
                                placement="right"
                                text={
                                  <Trans i18nKey="flows.loanForm.interestOnlyPayments.description" />
                                }
                              />
                            </>
                          </InputLabel>
                          <FormGroup>
                            {/* <Checkbox {...fieldToCheckbox(props)} /> */}
                            <Slider
                              className={classes.slider}
                              valueLabelDisplay="auto"
                              value={interestOnlyValue}
                              onChange={(e, v) => setInterestOnlyValue(v)}
                              min={0}
                              max={numberOfPayments}
                              aria-label="interest-only payments"
                              {...fieldToSlider(props)}
                            />
                          </FormGroup>
                          <Typography variant="caption">
                            <Trans i18nKey="flows.loanForm.interestOnly.payments" values={{ count: interestOnlyValue }} />
                             &nbsp;—&nbsp;
                            <Trans i18nKey="flows.loanForm.interestOnly.months" values={{ count: interestOnlyMonths }} />
                          </Typography>
                        </FormControl>
                      )}
                    </Field>
                  </Grid>

                  <Grid item xs={12}>
                    <Field name="loanData.processAsFunding">
                      {props => (
                        <FormControl id="process-as-funding" fullWidth margin="none" component="fieldset">
                          <InputLabel shrink className={classes.inputLabel}>
                            <>
                              <Trans i18nKey="flows.loanForm.processAsFunding" />
                              <HelpIcon
                                placement="right"
                                text={
                                  <Trans i18nKey="flows.loanForm.processAsFunding.description" />
                                }
                              />
                            </>
                          </InputLabel>
                          <FormGroup>
                            <Switch
                              className={classes.formControlSwitch}
                              edge="end"
                              inputProps={{
                                'aria-labelledby': 'process-as-funding',
                              }}
                              {...fieldToCheckbox(props)}
                            />
                          </FormGroup>
                        </FormControl>
                      )}
                    </Field>
                  </Grid>

                </Grid>
              </Collapse>
              <Chip
                className={classes.sectionTitle}
                icon={advancedOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                label="Advanced options"
                variant="default"
                deleteIcon={
                  advancedOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />
                }
                onClick={toggleAdvancedOpen}
              />
            </Grid>
            <Grid item xs={12} sm={9}>
              {/* Load Summary */}
              <LoanPreview className={classes.paper} data={amortization} />
            </Grid>
          </Grid>
        </>
      )}
    </Observer>
  )
}

LoanForm.propTypes = {
  values: PropTypes.object,
  errors: PropTypes.object,
}

const mapToProps = stores => ({
  amortization: stores.reportStore.amortization,
  busy: stores.reportStore.busy,
  getAmortizationSchedule: stores.reportStore.getAmortizationSchedule,
})
export default compose(
  inject(mapToProps),
  injectIntl,
)(LoanForm)
//

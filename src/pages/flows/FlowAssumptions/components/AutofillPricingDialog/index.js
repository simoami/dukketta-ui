import React, { useCallback, useState, useEffect, useMemo } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import classnames from 'classnames'
import { inject } from 'mobx-react'
import { injectIntl } from 'react-intl'
import { makeStyles } from '@material-ui/core/styles'
// Components
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import Button from '@material-ui/core/Button'
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import DialogTitle from '@material-ui/core/DialogTitle'
import Typography from '@material-ui/core/Typography'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import InputAdornment from '@material-ui/core/InputAdornment'
import Checkbox from '@material-ui/core/Checkbox'
import Radio from '@material-ui/core/Radio'
import RadioGroup from '@material-ui/core/RadioGroup'
import MenuItem from '@material-ui/core/MenuItem'
import Divider from '@material-ui/core/Divider'
import Table, { TableColumn } from 'components/Table'
import BulletLabel from 'components/BulletLabel'
import ListItem from '@material-ui/core/ListItem'
import ListItemText from '@material-ui/core/ListItemText'
import { useTranslation } from 'react-i18next'
import { Formik, Form, Field } from 'formik'
import { PricingAutofillSchema } from 'core/helpers/validations'
import { fieldToTextField, fieldToCheckbox, fieldToRadioGroup } from 'core/helpers/form'
import FormikEffect from 'core/helpers/FormikEffect'

const useStyles = makeStyles(theme => ({
  row: {},
  input: {
    width: 30,
    marginLeft: theme.spacing(1),
    marginRight: theme.spacing(1),
  },
  inputUnit: {
    width: 80,
  },
  inputFirst: {
    marginLeft: 0,
  },
  gridItem: {
    ...theme.typography.body2,
    lineHeight: '26px',
    marginTop: theme.spacing(1 / 2),
    marginBottom: theme.spacing(1 / 2),
  },
  divider: {
    width: '100%',
  },
  radioRow: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1 / 2),
  },
}))

const AutofillPricingDialog = ({ open, intl, totalAmount, onClose, onConfirm, generateSchedule }) => {
  const classes = useStyles()
  const { t } = useTranslation()
  const [previewRows, setPreviewRows] = useState([])

  const getSchedule = useCallback((values) => {
    const { startMonth, startYear, paymentRepeatType, paymentFrequency, totalPayments, totalYears, preserveDecimals, totalAmount } = values
    const start = startMonth - 1 + (startYear - 1) * 12
    const paymentLength =
      paymentRepeatType === 'payments'
        ? paymentFrequency * totalPayments
        : totalYears * 12
    return generateSchedule(
      start,
      paymentLength,
      paymentFrequency,
      totalAmount,
      preserveDecimals
    )
  }, [generateSchedule])

  const handleSubmit = useCallback(async (values, { setSubmitting }) => {
    setSubmitting(false)
    onConfirm && onConfirm(getSchedule(values))
    onClose()
  }, [getSchedule, onClose, onConfirm])

  const generatePreview = useCallback((values) => {
    setPreviewRows(getSchedule(values)
      .map((v, index) => {
        return {
          period: index,
          amount: v,
        }
      })
      .filter(d => d.amount > 0)
    )
    return previewRows
  }, [getSchedule, previewRows])

  const onChange = useCallback(({ values, formik: { isValid } }) => {
    if (isValid) {
      generatePreview(values)
    }
  }, [generatePreview])

  const rowGetter = useCallback(i => {
    return previewRows[i]
  }, [previewRows])

  const periodRenderer = useCallback(params => {
    const month = (params.value % 12) + 1
    const year = Math.ceil((params.value + 1) / 12)
    return <Typography variant="caption">{`Y${year} M${month}`}</Typography>
  }, [])

  const amountRenderer = useCallback(params => {
    return intl.formatNumber(params.value, { format: 'currency' })
  }, [intl])

  const initialValues = useMemo(() => PricingAutofillSchema().cast({ totalAmount }), [totalAmount])

  useEffect(() => {
    open && generatePreview(initialValues)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialValues])

  return (
    <Dialog
      open={open}
      onClose={onClose}
      disableAutoFocus
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        {({ values, isValid, dirty }) => (
          <Form>
            <FormikEffect onChange={onChange} />
            <DialogTitle>Pricing Autofill</DialogTitle>
            <DialogContent>
              <Grid container spacing={3}>
                <Grid item xs={12} className={classes.gridItem}>
                  <Typography variant="body1">
                    Use the autofill tool to split down a payment over a custom
                    period. The last payment is adjusted to match the total amount.
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={5} className={classes.gridItem}>
                  <BulletLabel number={1}>Payment Starts</BulletLabel>
                </Grid>
                <Grid item xs={12} sm={7} className={classes.gridItem}>
                  {t('flows.autoFill.paymentStart')}
                  <Field name="startMonth">
                    {props => (
                      <TextField
                        select
                        margin="none"
                        {...fieldToTextField(props)}
                      >
                        {[...new Array(12)].map((e, i) => (
                          <MenuItem key={i + 1} value={i + 1}>{`Month ${i +
                            1}`}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  </Field>
               of
                  <Field name="startYear">
                    {props => (
                      <TextField
                        select
                        margin="none"
                        {...fieldToTextField(props)}
                      >
                        {[...new Array(30)].map((e, i) => (
                          <MenuItem key={i + 1} value={i + 1}>{`Year ${i + 1}`}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  </Field>
                </Grid>

                <Divider className={classes.divider} />

                <Grid item xs={12} sm={5} className={classes.gridItem}>
                  <BulletLabel number={2}>Payment Breakdown</BulletLabel>
                </Grid>
                <Grid item xs={12} sm={7} className={classes.gridItem}>
                  <Typography variant="body1" component="div">
                    Make a payment
                    <Field name="paymentFrequency">
                      {props => (

                        <TextField
                          select
                          margin="none"
                          {...fieldToTextField(props)}
                        >
                          <MenuItem key={1} value={1}>
                            every month
                          </MenuItem>
                          {[...new Array(5)].map((e, i) => (
                            <MenuItem key={i + 2} value={i + 2}>{`every ${i + 2} months`}
                            </MenuItem>
                          ))}
                          <MenuItem key={12} value={12}>
                            once a year
                          </MenuItem>
                        </TextField>
                      )}
                    </Field>
                  </Typography>
                  <div>
                    <Field name="paymentRepeatType">
                      {props => (
                        <RadioGroup
                          aria-label="payment-breakdown-type"
                          className={classes.group}
                          {...fieldToRadioGroup(props)}
                        >
                          <FormControlLabel
                            className={classes.radioRow}
                            value="payments"
                            control={<Radio />}
                            label={
                              <span>
                                Repeat over
                                <Field name="totalPayments">
                                  {props => (
                                    <TextField
                                      type="number"
                                      margin="none"
                                      className={classes.input}
                                      {...fieldToTextField(props)}
                                    />
                                  )}
                                </Field>
                                payment(s)
                              </span>
                            }
                          />
                          <FormControlLabel
                            className={classes.radioRow}
                            value="years"
                            control={<Radio />}
                            label={
                              <span>
                                Repeat over
                                <Field name="totalYears">
                                  {props => (
                                    <TextField
                                      type="number"
                                      margin="none"
                                      className={classes.input}
                                      {...fieldToTextField(props)}
                                    />
                                  )}
                                </Field>
                                year(s)
                              </span>
                            }
                          />
                        </RadioGroup>
                      )}
                    </Field>
                    <Field name="preserveDecimals">
                      {props => (
                        <FormControlLabel
                          className={classes.radioRow}
                          value="preserveDecimals"
                          control={
                            <Checkbox
                              {...fieldToCheckbox(props)}
                            />
                          }
                          label="Preserve Decimals"
                        />
                      )}
                    </Field>
                  </div>
                </Grid>
                <Divider className={classes.divider} />
                <Grid item xs={12} sm={5} className={classes.gridItem}>
                  <BulletLabel number={3}>Total Amount</BulletLabel>
                </Grid>
                <Grid item xs={12} sm={7} className={classes.gridItem}>
                  <Field name="totalAmount">
                    {props => (
                      <TextField
                        type="number"
                        className={classnames(
                          classes.input,
                          classes.inputUnit,
                          classes.inputFirst
                        )}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end" disableTypography>
                              <Typography variant="caption">USD</Typography>
                            </InputAdornment>
                          ),
                        }}
                        {...fieldToTextField(props)}
                      />
                    )}
                  </Field>
                </Grid>

                <Divider className={classes.divider} />

                <Grid item xs={12} sm={5}>
                  <BulletLabel number={4}>Schedule Preview</BulletLabel>
                </Grid>

                <Grid item xs={12} sm={7}>
                  <Table
                    // binding to array properties
                    rowGetter={rowGetter}
                    rowCount={previewRows.length}
                    rowHeight={28}
                    headerHeight={26}
                    height={120}
                    emptyRowsView={EmptyRowsView}
                    // onRowUpdated={onTableRowUpdated}
                  >
                    <TableColumn
                      key="period"
                      headerName="SCHEDULE"
                      width={140}
                      cellRenderer={periodRenderer}
                    />
                    <TableColumn
                      key="amount"
                      headerName="AMOUNT"
                      width={140}
                      cellRenderer={amountRenderer}
                    />
                  </Table>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={onClose} color="primary">
                Cancel
              </Button>
              <Button
                type="submit"
                color="primary"
                disabled={values.totalAmount === 0}
              >
                Apply
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  )
}

const EmptyRowsView = () => (
  <ListItem>
    <ListItemText secondary="Set the total amount to show a preview." />
  </ListItem>
)

AutofillPricingDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  totalAmount: PropTypes.number,
  onConfirm: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
  generateSchedule: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  generateSchedule: stores.flowPricingStore.generateSchedule,
})

export default compose(
  inject(mapStateToProps),
  injectIntl
)(AutofillPricingDialog)

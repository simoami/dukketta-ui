import React, { useMemo, useEffect, useCallback } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import {
  monthsBetween,
  parseDate,
  stringDateWithOffset,
  pick,
  toJson,
} from 'core/helpers/common'
import { Formik, Form, Field } from 'formik'
import { fieldToTextField, fieldToMonthField } from 'core/helpers/form'
import { FlowPropertiesSchema } from 'core/helpers/validations'
// Components
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import Button from 'components/Button'
import CircularProgress from '@material-ui/core/CircularProgress'
import Typography from '@material-ui/core/Typography'
import MonthField from 'components/MonthField'
import HelpIcon from 'components/HelpIcon'
import NavigateNextIcon from '@material-ui/icons/NavigateNext'
import Chip from '@material-ui/core/Chip'
import { Trans, useTranslation } from 'react-i18next'
import { useRouteMatch } from 'react-router'

const useStyles = makeStyles(theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(2),
    backgroundColor: theme.palette.common.white,
  }),
  content: {
    [theme.breakpoints.up('md')]: {
      maxWidth: 700,
    },
  },
  field: {
    width: 150,
  },
  button: {
    marginRight: theme.spacing(1),
  },
  actionBar: {
    marginTop: theme.spacing(1),
  },
  labelControl: {
    marginTop: theme.spacing(2),
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12,
  },
  avatar: {
    backgroundColor: theme.standards.colors.gray[400],
  },
  icon: {
    width: 40,
    height: 40,
  },
  divider: {
    margin: theme.spacing(1, 0),
  },
  fsLabel: {
    marginBottom: -theme.spacing(1),
  },
  separator: {
    margin: theme.spacing(0, 0.25),
  },
  path: {
    display: 'flex',
    alignItems: 'center',
  },
}))

const FlowProperties = ({ flow, busy, getFlowById, updateFlowById, flowStore }) => {
  const classes = useStyles()
  const { t } = useTranslation()
  const { params: { flowId } } = useRouteMatch()

  const project = flow?.group?.entity?.project

  const getStringDate = useCallback(value => {
    const offset = value || 0
    return project && project.startPeriod
      ? stringDateWithOffset(parseDate(project.startPeriod), offset)
      : ''
  }, [project])

  const getOffset = useCallback(value => {
    return (project?.startPeriod && value)
      ? monthsBetween(parseDate(project?.startPeriod), parseDate(value.stringValue))
      : 0
  }, [project])

  const handleSubmit = useCallback((values, { setSubmitting, resetForm }) => {
    updateFlowById(flowId, values)
      .then(() => resetForm(values))
      .then(() => getFlowById(flowId))
      .finally(() => setSubmitting(false))
  }, [flowId, getFlowById, updateFlowById])

  const bsSubcategoryLabel =
      flow &&
      (
        flowStore.balanceSheetSubcategoryOptions.find(
          v => v.id === flow.balanceSheetSubcategory
        ) || {}
      ).name
  const plSubcategoryLabel =
      flow &&
      (
        flowStore.profitLossSubcategoryOptions.find(
          v => v.id === flow.profitLossSubcategory
        ) || {}
      ).name
  const offset = (flow && flow.startOffset) || 0
  const stringDate =
      project && project.startPeriod
        ? stringDateWithOffset(parseDate(project.startPeriod), offset)
        : ''

  const initialValues = useMemo(() => {
    const values = toJson(flow)
    return FlowPropertiesSchema().cast(pick(values || {}, 'name', 'description', 'startOffset'))
  }, [flow])

  const loadData = useCallback(async id => {
    try {
      await getFlowById(id)
    } catch (err) {
      console.error(err)
      // setError(err)
    }
  }, [getFlowById])

  useEffect(() => {
    loadData(flowId)
  }, [flowId, loadData])

  if (!flow) {
    return busy ? (
      <CircularProgress color="inherit" className={classes.buttonProgress} />
    ) : null
  }

  return (
    <Observer>
      {() => (
        <Formik
          initialValues={initialValues}
          validationSchema={FlowPropertiesSchema()}
          onSubmit={handleSubmit}
        >
          {({ dirty, isValid, isSubmitting, handleReset }) => (
            <Form>
              <div className={classes.root}>
                <Grid container spacing={3} className={classes.content}>
                  <Grid item xs={12} md={6}>
                    <Field name="name">
                      {(props) => (
                        <TextField
                          fullWidth
                          margin="none"
                          label={<Trans i18nKey="common.labels.name" />}
                          placeholder={t('common.instructions.provideName')}
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Field name="description">
                      {(props) => (
                        <TextField
                          fullWidth
                          multiline
                          rowsMax={4}
                          margin="none"
                          label={<Trans i18nKey="common.labels.description" />}
                          placeholder={t('common.instructions.provideDescription')}
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>

                  {stringDate && (
                    <Grid item xs={12} md={6}>
                      <Field name="startOffset">
                        {(props) => (
                          <MonthField
                            fullWidth
                            margin="none"
                            label={<Trans i18nKey="common.labels.startPeriod" />}
                            placeholder={t('common.instructions.provideStartPeriod')}
                            {...fieldToMonthField(props, {
                              getStringValue: getStringDate,
                              getOffset,
                            })}
                          />
                        )}
                      </Field>
                    </Grid>
                  )}

                  <Grid item xs={12}>
                    <div className={classes.divider} />
                    <Grid container spacing={3} alignItems="flex-end">
                      {/* Row 1 */}
                      <Grid item xs={12} sm={4} className={classes.fsLabel}>
                        <Typography variant="subtitle1" paragraph>
                          <Trans i18nKey="flows.common.profitLoss.label" />
                          <HelpIcon
                            placement="right"
                            text={<Trans i18nKey="flows.common.profitLoss.definition" />}
                          />
                        </Typography>
                        <div className={classes.path}>
                          <Chip
                            label={
                              <Trans
                                i18nKey={`flows.common.profitLoss.${flow && flow.profitLoss}`}
                              />
                            }
                          />
                          {plSubcategoryLabel && <NavigateNextIcon className={classes.separator} />}
                          {plSubcategoryLabel && <Chip label={plSubcategoryLabel} />}
                        </div>
                      </Grid>

                      {/* Row 2 */}
                      <Grid item xs={12} sm={4} className={classes.fsLabel}>
                        <Typography variant="subtitle1" paragraph>
                          <Trans i18nKey="flows.common.cashFlow.label" />
                          <HelpIcon
                            placement="right"
                            text={<Trans i18nKey="flows.common.cashFlow.definition" />}
                          />
                        </Typography>
                        <Chip
                          label={
                            <Trans i18nKey={`flows.common.cashFlow.${flow && flow.cashFlow}`} />
                          }
                        />
                      </Grid>

                      {/* Row 3 */}
                      <Grid item xs={12} sm={4} className={classes.fsLabel}>
                        <Typography variant="subtitle1" paragraph>
                          <Trans i18nKey="flows.common.balanceSheet.label" />
                          <HelpIcon
                            placement="right"
                            text={<Trans i18nKey="flows.common.balanceSheet.definition" />}
                          />
                        </Typography>
                        <div className={classes.path}>
                          <Chip
                            label={
                              <Trans
                                i18nKey={`flows.common.balanceSheet.${flow && flow.balanceSheet}`}
                              />
                            }
                          />
                          {bsSubcategoryLabel && <NavigateNextIcon className={classes.separator} />}
                          {bsSubcategoryLabel && <Chip label={bsSubcategoryLabel} />}
                        </div>
                      </Grid>
                    </Grid>
                  </Grid>

                  <Grid item xs={12} className={classes.actionBar}>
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
                  </Grid>
                </Grid>
              </div>
            </Form>
          )}
        </Formik>
      )}
    </Observer>
  )
}

FlowProperties.propTypes = {
  flowId: PropTypes.string,
  flow: PropTypes.object,
  busy: PropTypes.bool,
  project: PropTypes.object,
  getFlowById: PropTypes.func.isRequired,
  updateFlowById: PropTypes.func.isRequired,
  flowStore: PropTypes.object,
  error: PropTypes.object,
}

const mapStateToProps = stores => ({
  flow: stores.flowStore.item,
  busy: stores.flowStore.busy,
  getFlowById: stores.flowStore.getById,
  updateFlowById: stores.flowStore.updateById,
  flowStore: stores.flowStore,
  error: stores.flowStore.error,
})

export default compose(inject(mapStateToProps))(FlowProperties)

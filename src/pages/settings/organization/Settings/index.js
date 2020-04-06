import React, { useEffect, useMemo, useCallback, useState } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { Field, Form, Formik } from 'formik'
import Typography from '@material-ui/core/Typography'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import { makeStyles } from '@material-ui/core/styles'
import { fieldToTextField, fieldToCheckbox } from 'core/helpers/form'
import { OrganizationSettingsSchema } from 'core/helpers/validations'
import { toJson, pick, getSubdomain, extractError } from 'core/helpers/common'
import Button from 'components/Button'
import NotificationBar from 'components/NotificationBar'
import { Trans, useTranslation } from 'react-i18next'
import { InputAdornment, Checkbox, FormControlLabel } from '@material-ui/core'
import HelpIcon from 'components/HelpIcon'
import ErrorBoundary from 'components/ErrorBoundary'

const useStyles = makeStyles(theme => ({
  sectionTitle: {
    marginBottom: theme.spacing(2),
    '&:not(:first-child)': {
      marginTop: theme.spacing(6),
    },
  },
  button: {
    marginRight: theme.spacing(1),
  },
  actionBar: {
    marginTop: theme.spacing(2),
  },
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25,
  }),
  radioRow: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1 / 2),
  },
}))

function Settings({ organization, getOrganization, updateOrganization }) {
  const classes = useStyles()
  const subdomain = useMemo(getSubdomain)
  const [error, setError] = useState(null)
  const { t } = useTranslation()
  const onSubmit = useCallback(async (values, { setSubmitting, resetForm }) => {
    try {
      setError(null)
      await updateOrganization(subdomain, values)
      resetForm(values)
      setSubmitting(false)
    } catch (err) {
      setSubmitting(false)
      if (err.response && [400, 403, 409, 422].includes(err.response.status)) {
        setError(extractError(err))
      }
    }
  }, [subdomain, updateOrganization])

  const initialValues = useMemo(() => {
    return OrganizationSettingsSchema().cast(pick(toJson(organization) || {},
      'name',
      'subdomain',
      // 'logoUrl',
      // 'ipRestrictions',
      // 'forceTwoFactor',
      'autoJoinDomain',
      'onlyAllowDomain'
    ))
  }, [organization])

  const loadData = useCallback(async () => {
    try {
      subdomain && !organization && await getOrganization(subdomain)
    } catch (err) {
      console.error(err)
      setError(err)
    }
  }, [getOrganization, organization, subdomain])

  useEffect(() => {
    loadData()
  }, [loadData])

  return (
    <Observer>
      {() => (
        <div className={classes.content}>
          <ErrorBoundary error={error}>
            <Typography variant="h6" className={classes.sectionTitle}>
              <Trans i18nKey="organization.settings.title" />
            </Typography>
            <Formik
              enableReinitialize
              initialValues={initialValues}
              validationSchema={OrganizationSettingsSchema()}
              onSubmit={onSubmit}
            >
              {({ values, dirty, isValid, isSubmitting, handleReset }) => (
                <Form>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <NotificationBar
                        type="error"
                        disableGutters
                        message={error}
                        effect="scale"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Field name="name">
                        {props => (
                          <TextField
                            fullWidth
                            margin="none"
                            label={
                              <Trans i18nKey="organization.settings.name" />
                            }
                            placeholder={t('organization.settings.name.placeholder')}
                            {...fieldToTextField(props)}
                          />
                        )}
                      </Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Field name="subdomain">
                        {props => (
                          <TextField
                            fullWidth
                            margin="none"
                            label={<Trans i18nKey="organization.settings.subdomain" />}
                            placeholder={t('organization.settings.subdomain.placeholder')}
                            InputProps={{
                              endAdornment: (
                                <InputAdornment position="end" disableTypography>
                                  <Typography variant="body2">.dukketta.com</Typography>
                                </InputAdornment>
                              ),
                            }}
                            {...fieldToTextField(props, {
                              helperText: <Trans i18nKey="organization.settings.subdomain.helperText" />,
                            })}
                          />
                        )}
                      </Field>
                    </Grid>

                    <Grid item xs={12} container>
                      <Grid item xs={12}>
                        <Field name="autoJoinDomain">
                          {props => (
                            <FormControlLabel
                              className={classes.radioRow}
                              value="true"
                              control={<Checkbox {...fieldToCheckbox(props)} />}
                              label={
                                <>
                                  <Trans i18nKey="organization.settings.autoJoinDomain" />
                                  <HelpIcon text={
                                    <Trans i18nKey="organization.settings.autoJoinDomain.helperText" />
                                  }
                                  />
                                </>
                              }
                            />
                          )}
                        </Field>
                      </Grid>

                      <Grid item xs={12}>
                        <Field name="onlyAllowDomain">
                          {props => (
                            <FormControlLabel
                              className={classes.radioRow}
                              value="true"
                              control={<Checkbox {...fieldToCheckbox(props)} />}
                              label={
                                <>
                                  <Trans i18nKey="organization.settings.onlyAllowDomain" />
                                  <HelpIcon text={
                                    <Trans i18nKey="organization.settings.onlyAllowDomain.helperText" />
                                  }
                                  />
                                </>
                              }
                            />
                          )}
                        </Field>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid container spacing={3}>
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
                </Form>
              )}
            </Formik>
          </ErrorBoundary>
        </div>
      )}
    </Observer>
  )
}

Settings.propTypes = {
  organization: PropTypes.object,
  getOrganization: PropTypes.func.isRequired,
  updateOrganization: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  organization: stores.organizationStore.item,
  getOrganization: stores.organizationStore.get,
  updateOrganization: stores.organizationStore.update,
})

export default compose(inject(mapStateToProps))(Settings)

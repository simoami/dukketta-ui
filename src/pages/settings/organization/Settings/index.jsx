import React, { useEffect, useMemo, useCallback, useState } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import compose from '@shopify/react-compose'
import { Field, Form, Formik } from 'formik'
import Typography from '@material-ui/core/Typography'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import { makeStyles } from '@material-ui/core/styles'
import { fieldToTextField, fieldToCheckbox, fieldToPanelField } from '@/core/helpers/form'
import { OrganizationSettingsSchema } from '@/core/helpers/validations'
import { toJson, pick, getSubdomain, extractError } from '@/core/helpers/common'
import Button from '@/components/Button'
import NotificationBar from '@/components/NotificationBar'
import { Trans, useTranslation } from 'react-i18next'
import { InputAdornment, Checkbox, FormControlLabel } from '@material-ui/core'
import ErrorBoundary from '@/components/ErrorBoundary'
import { PanelField, PanelHeader, Panel } from '@/components/Panel'
import Loader from '@/components/Loader'
import { openConfirmDialog } from '@/components/ConfirmationDialog'
import SettingsPageHeader from '@/pages/settings/components/settingsPageHeader'

const useStyles = makeStyles((theme) => ({
  content: {
    paddingBottom: 25,
    position: 'relative',
  },
  button: {
    marginRight: theme.spacing(1),
  },
  actionBar: {
    marginTop: theme.spacing(2),
  },
  radioRow: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1 / 2),
  },
}))

// const crumbItem = { id: 'org-settings', path: '/settings/organization', title: 'General' }

function Settings({ organization, getOrganization, updateOrganization }) {
  const classes = useStyles()
  const subdomain = useMemo(getSubdomain, [])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState('')

  const { t } = useTranslation()
  const handleSubmit = useCallback(
    async (values, { setSubmitting, resetForm }) => {
      try {
        setError(null)
        setLoading('Saving organization settings')
        await updateOrganization(subdomain, values)
        resetForm({ values })
      } catch (err) {
        if (err.response && [400, 403, 409, 422].includes(err.response.status)) {
          setError(extractError(err))
        }
      } finally {
        setSubmitting(false)
        setLoading('')
      }
    },
    [subdomain, updateOrganization],
  )

  const initialValues = useMemo(() => {
    return OrganizationSettingsSchema().cast(
      pick(
        toJson(organization) || {},
        'name',
        'subdomain',
        // 'logoUrl',
        // 'ipRestrictions',
        'forceTwoFactor',
        'autoJoinDomain',
        'onlyAllowDomain',
      ),
    )
  }, [organization])

  const handleRemoveOrganization = useCallback(() => {
    openConfirmDialog({
      // title: <Trans i18nKey="organization.settings.removeOrganization.confirmation.title" />,
      message: (
        <Trans
          i18nKey="organization.settings.removeOrganization.confirmation.description"
          values={organization}
        />
      ),
      destructive: true,
      onConfirm: async () => {
        setLoading('Removing Organization')
        try {
          // await deleteOrganization(project)
          // setRedirect(ROUTE_PROJECTS)
        } finally {
          setLoading('')
        }
      },
    })
  }, [organization])

  const loadData = useCallback(async () => {
    try {
      if (subdomain && !organization) {
        setLoading('Loading organization settings')
        await getOrganization(subdomain)
      }
    } catch (err) {
      console.error(err)
      setError(err)
    } finally {
      setLoading('')
    }
  }, [getOrganization, organization, subdomain])

  useEffect(() => {
    loadData()
  }, [loadData])

  return (
    <Observer>
      {() => (
        <div className={classes.content}>
          <Loader content={loading} active={!!loading} backdrop />
          <ErrorBoundary error={error}>
            <SettingsPageHeader title={<Trans i18nKey="organization.settings.title" />} />
            <Formik
              enableReinitialize
              initialValues={initialValues}
              validationSchema={OrganizationSettingsSchema()}
              onSubmit={handleSubmit}
            >
              {({ values, dirty, isValid, isSubmitting, handleReset }) => (
                <Form>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <NotificationBar type="error" disableGutters message={error} effect="scale" />
                    </Grid>
                  </Grid>
                  <Panel variant="outlined">
                    <PanelHeader
                      title={<Trans i18nKey="organization.settings.section.general" />}
                    />
                    <Field name="subdomain">
                      {(props) => (
                        <PanelField
                          required
                          label={<Trans i18nKey="organization.settings.subdomain" />}
                          help={<Trans i18nKey="organization.settings.subdomain.description" />}
                          placeholder={t('organization.settings.subdomain.placeholder')}
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              fullWidth
                              size="small"
                              margin="none"
                              variant="outlined"
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment position="end" disableTypography>
                                    <Typography variant="body2">.dukketta.com</Typography>
                                  </InputAdornment>
                                ),
                              }}
                              {...fieldToTextField(props)}
                              helperText=""
                            />
                          }
                        />
                      )}
                    </Field>
                    <Field name="name">
                      {(props) => (
                        <PanelField
                          required
                          label={<Trans i18nKey="organization.settings.name" />}
                          help={<Trans i18nKey="organization.settings.name.description" />}
                          placeholder={t('organization.settings.name.placeholder')}
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              fullWidth
                              size="small"
                              margin="none"
                              variant="outlined"
                              {...fieldToTextField(props)}
                              helperText=""
                            />
                          }
                        />
                      )}
                    </Field>
                  </Panel>
                  <Panel variant="outlined">
                    <PanelHeader
                      title={<Trans i18nKey="organization.settings.section.security" />}
                    />
                    <Field name="forceTwoFactor">
                      {(props) => (
                        <PanelField
                          label={<Trans i18nKey="organization.settings.forceTwoFactor" />}
                          help={
                            <Trans i18nKey="organization.settings.forceTwoFactor.description" />
                          }
                          {...fieldToPanelField(props)}
                          field={
                            <FormControlLabel
                              value="true"
                              control={<Checkbox {...fieldToCheckbox(props)} />}
                            />
                          }
                        />
                      )}
                    </Field>
                    <Field name="autoJoinDomain">
                      {(props) => (
                        <PanelField
                          label={<Trans i18nKey="organization.settings.autoJoinDomain" />}
                          help={
                            <Trans i18nKey="organization.settings.autoJoinDomain.description" />
                          }
                          {...fieldToPanelField(props)}
                          field={
                            <FormControlLabel
                              value="true"
                              control={<Checkbox {...fieldToCheckbox(props)} />}
                            />
                          }
                        />
                      )}
                    </Field>
                    <Field name="onlyAllowDomain">
                      {(props) => (
                        <PanelField
                          label={<Trans i18nKey="organization.settings.onlyAllowDomain" />}
                          help={
                            <Trans i18nKey="organization.settings.onlyAllowDomain.description" />
                          }
                          {...fieldToPanelField(props)}
                          field={
                            <FormControlLabel
                              value="true"
                              control={<Checkbox {...fieldToCheckbox(props)} />}
                            />
                          }
                        />
                      )}
                    </Field>
                  </Panel>

                  <Panel variant="outlined">
                    <PanelHeader
                      title={<Trans i18nKey="organization.settings.section.removeOrganization" />}
                    />
                    <PanelField
                      label={<Trans i18nKey="organization.settings.removeOrganization" />}
                      help={
                        <Trans i18nKey="organization.settings.removeOrganization.description" />
                      }
                    >
                      <Button destructive color="primary" onClick={handleRemoveOrganization}>
                        <Trans i18nKey="organization.settings.section.removeOrganization" />
                      </Button>
                    </PanelField>
                  </Panel>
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

const mapStateToProps = (stores) => ({
  organization: stores.organizationStore.item,
  getOrganization: stores.organizationStore.get,
  updateOrganization: stores.organizationStore.update,
})

export default compose(inject(mapStateToProps))(Settings)

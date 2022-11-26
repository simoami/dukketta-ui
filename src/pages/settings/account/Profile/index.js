import React, { useEffect, useMemo, useCallback, useState } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { Field, Form, Formik } from 'formik'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import MenuItem from '@material-ui/core/MenuItem'
import { makeStyles } from '@material-ui/core/styles'
import { fieldToTextField, fieldToPanelField } from 'core/helpers/form'
import { ProfileSchema } from 'core/helpers/validations'
import { toJson, pick, memoize, extractError } from 'core/helpers/common'
import Button from 'components/Button'
import NotificationBar from 'components/NotificationBar'
import { Trans, useTranslation } from 'react-i18next'
import { getAllCountries, getTimezonesForCountry } from 'countries-and-timezones'
import { Panel, PanelHeader, PanelField } from 'components/Panel'
import ErrorBoundary from 'components/ErrorBoundary'
import Loader from 'components/Loader'
import SettingsPageHeader from 'pages/settings/components/settingsPageHeader'

const useStyles = makeStyles((theme) => ({
  button: {
    marginRight: theme.spacing(1),
  },
  actionBar: {
    marginTop: theme.spacing(2),
  },
  content: {
    paddingBottom: 25,
    position: 'relative',
  },
}))

const getCountries = memoize(() => {
  const countries = getAllCountries()
  return Object.keys(countries).map((k) => ({
    id: countries[k].id.toLowerCase(),
    name: countries[k].name,
  }))
})

const getTimezones = memoize((country) => {
  try {
    if (!country) return []
    return getTimezonesForCountry((country || 'US').toUpperCase())
  } catch (error) {
    return []
  }
})

function Profile({ profile, getProfile, updateProfile }) {
  const classes = useStyles()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState('')

  const { t } = useTranslation()
  const countries = useMemo(() => getCountries(), [])
  const handleSubmit = useCallback(
    async (values, { setSubmitting, resetForm }) => {
      try {
        setError(null)
        setLoading('Saving profile')
        // language == '' is no longer allowed, override with null
        const data = {
          ...values,
          language: values.language || null,
        }
        await updateProfile(data)
        resetForm({ values })
      } catch (err) {
        if (err.response && [400, 409, 422].includes(err.response.status)) {
          setError(extractError(err))
        }
      } finally {
        setSubmitting(false)
        setLoading('')
      }
    },
    [updateProfile],
  )

  const initialValues = useMemo(() => {
    const values = toJson(profile)
    return ProfileSchema().cast(
      pick(
        values || {},
        'name',
        'username',
        'title',
        'phone',
        'language',
        'countryCode',
        'timezone',
      ),
    )
  }, [profile])
  const loadData = useCallback(async () => {
    if (!profile) {
      setLoading('Loading profile')
      await getProfile()
      setLoading('')
    }
  }, [getProfile, profile])

  useEffect(() => {
    loadData()
  }, [getProfile, loadData, profile])

  return (
    <Observer>
      {() => (
        <div className={classes.content}>
          <Loader content={loading} active={!!loading} backdrop />
          <ErrorBoundary error={error}>
            <SettingsPageHeader title={<Trans i18nKey="account.profile.section.profile" />} />
            <Formik
              enableReinitialize
              initialValues={initialValues}
              validationSchema={ProfileSchema()}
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
                      title={<Trans i18nKey="account.profile.section.accountDetails" />}
                    />
                    <Field name="name">
                      {(props) => (
                        <PanelField
                          required
                          label={<Trans i18nKey="account.profile.name" />}
                          help={<Trans i18nKey="account.profile.name.description" />}
                          placeholder={t('account.profile.name.placeholder')}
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
                    <Field name="username">
                      {(props) => (
                        <PanelField
                          required
                          label={<Trans i18nKey="account.profile.username" />}
                          help={<Trans i18nKey="account.profile.username.description" />}
                          placeholder={t('account.profile.username.placeholder')}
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
                    <Field name="title">
                      {(props) => (
                        <PanelField
                          label={<Trans i18nKey="account.profile.title" />}
                          help={<Trans i18nKey="account.profile.title.description" />}
                          placeholder={t('account.profile.title.placeholder')}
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
                    <Field name="phone">
                      {(props) => (
                        <PanelField
                          label={<Trans i18nKey="account.profile.phone" />}
                          help={<Trans i18nKey="account.profile.phone.description" />}
                          placeholder={t('account.profile.phone.placeholder')}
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
                    <PanelHeader title={<Trans i18nKey="account.profile.section.preferences" />} />
                    <Field name="language">
                      {(props) => (
                        <PanelField
                          label={<Trans i18nKey="account.profile.language" />}
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              select
                              fullWidth
                              size="small"
                              margin="none"
                              variant="outlined"
                              {...fieldToTextField(props)}
                              helperText=""
                            >
                              <MenuItem value="">
                                <em>
                                  <Trans i18nKey="account.profile.language.auto" />
                                </em>
                              </MenuItem>
                              <MenuItem value="en-us">
                                <Trans i18nKey="account.profile.language.en-us" />
                              </MenuItem>
                              <MenuItem value="fr-fr">
                                <Trans i18nKey="account.profile.language.fr-fr" />
                              </MenuItem>
                            </TextField>
                          }
                        />
                      )}
                    </Field>
                    <Field name="countryCode">
                      {(props) => (
                        <PanelField
                          label={<Trans i18nKey="account.profile.country" />}
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              select
                              fullWidth
                              size="small"
                              margin="none"
                              variant="outlined"
                              {...fieldToTextField(props)}
                              onChange={(e) => {
                                props.form.handleChange(e)
                                props.form.setFieldValue('timezone', '')
                              }}
                              helperText=""
                            >
                              <MenuItem value="">
                                <em>
                                  <Trans i18nKey="common.instructions.selectOption" />
                                </em>
                              </MenuItem>
                              {countries.map((c) => (
                                <MenuItem key={`country-${c.id}`} value={c.id}>
                                  {c.name}
                                </MenuItem>
                              ))}
                            </TextField>
                          }
                        />
                      )}
                    </Field>
                    <Field name="timezone">
                      {(props) => (
                        <PanelField
                          label={<Trans i18nKey="account.profile.timezone" />}
                          {...fieldToPanelField(props)}
                          field={
                            <TextField
                              select
                              fullWidth
                              size="small"
                              margin="none"
                              variant="outlined"
                              {...fieldToTextField(props)}
                              helperText=""
                            >
                              <MenuItem value="">
                                <em>
                                  <Trans i18nKey="common.instructions.selectOption" />
                                </em>
                              </MenuItem>
                              {getTimezones(values.countryCode).map((c) => (
                                <MenuItem key={`country-${c.name}`} value={c.name}>
                                  {c.name}
                                </MenuItem>
                              ))}
                            </TextField>
                          }
                        />
                      )}
                    </Field>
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

Profile.propTypes = {
  profile: PropTypes.object,
  emails: PropTypes.array,
  getProfile: PropTypes.func.isRequired,
  updateProfile: PropTypes.func.isRequired,
  busy: PropTypes.bool,
}

const mapStateToProps = (stores) => ({
  emails: stores.userStore.emails,
  getProfile: stores.userStore.getProfile,
  updateProfile: stores.userStore.updateProfile,
  profile: stores.userStore.profile,
  busy: stores.userStore.busy,
})

export default compose(inject(mapStateToProps))(Profile)

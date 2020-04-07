import React, { useEffect, useMemo, useCallback, useState } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import { Field, Form, Formik } from 'formik'
import Typography from '@material-ui/core/Typography'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import MenuItem from '@material-ui/core/MenuItem'
import { makeStyles } from '@material-ui/core/styles'
import { fieldToTextField } from 'core/helpers/form'
import { ProfileSchema } from 'core/helpers/validations'
import { toJson, pick, memoize, extractError } from 'core/helpers/common'
import Button from 'components/Button'
import NotificationBar from 'components/NotificationBar'
import { Trans, useTranslation } from 'react-i18next'
import {
  getAllCountries,
  getTimezonesForCountry,
} from 'countries-and-timezones'

const useStyles = makeStyles(theme => ({
  sectionTitle: {
    margin: theme.spacing(3.5, 0),
  },
  button: {
    marginRight: theme.spacing(1),
  },
  actionBar: {
    marginTop: theme.spacing(2),
  },
  content: theme.mixins.gutters({
    paddingBottom: 25,
  }),
}))

const getCountries = memoize(() => {
  const countries = getAllCountries()
  return Object.keys(countries).map(k => ({ id: countries[k].id.toLowerCase(), name: countries[k].name }))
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
  const { t } = useTranslation()
  const countries = useMemo(() => getCountries(), [])
  const onSubmit = useCallback(async (values, { setSubmitting, resetForm }) => {
    try {
      setError(null)
      // language == '' is no longer allowed, override with null
      const data = {
        ...values,
        language: values.language || null,
      }
      await updateProfile(data)
      resetForm(values)
      setSubmitting(false)
    } catch (err) {
      setSubmitting(false)
      if (err.response && [400, 409, 422].includes(err.response.status)) {
        setError(extractError(err))
      }
    }
  }, [updateProfile])

  const initialValues = useMemo(() => {
    const values = toJson(profile)
    return ProfileSchema().cast(pick(values || {}, 'name', 'username', 'title', 'phone', 'language', 'countryCode', 'timezone'))
  }, [profile])

  useEffect(() => {
    !profile && getProfile()
  }, [getProfile, profile])

  return (
    <Observer>
      {() => (
        <div className={classes.content}>
          <Typography variant="h5" className={classes.sectionTitle}>
            <Trans i18nKey="account.profile.section.profile" />
          </Typography>

          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={ProfileSchema()}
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
                          size="small"
                          variant="outlined"
                          label={
                            <Trans i18nKey="account.profile.name" />
                          }
                          placeholder={t('account.profile.namePlaceholder')}
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Field name="username">
                      {props => (
                        <TextField
                          fullWidth
                          margin="none"
                          size="small"
                          variant="outlined"
                          label={<Trans i18nKey="account.profile.username" />}
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Field name="title">
                      {props => (
                        <TextField
                          fullWidth
                          margin="none"
                          size="small"
                          variant="outlined"
                          label={<Trans i18nKey="account.profile.title" />}
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* <Grid item xs={12} sm={6}>
              <Field name="company">
                {props => (
                  <TextField
                    fullWidth
                    margin="none"
                    label={<Trans i18nKey="account.profile.company" />}
                    {...fieldToTextField(props)}
                  />
                )}
              </Field>
            </Grid> */}

                  <Grid item xs={12} sm={6}>
                    <Field name="phone">
                      {props => (
                        <TextField
                          fullWidth
                          margin="none"
                          size="small"
                          variant="outlined"
                          label={<Trans i18nKey="account.profile.phone" />}
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>
                </Grid>

                <Typography variant="h5" className={classes.sectionTitle}>
                  <Trans i18nKey="account.profile.section.myPreferences" />
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <Field name="language">
                      {props => (
                        <TextField
                          fullWidth
                          select
                          margin="none"
                          size="small"
                          variant="outlined"
                          label={
                            <Trans i18nKey="account.profile.language" />
                          }
                          SelectProps={{ displayEmpty: true }}
                          InputLabelProps={{ shrink: true }}
                          {...fieldToTextField(props)}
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
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Field name="countryCode">
                      {props => (
                        <TextField
                          fullWidth
                          select
                          margin="none"
                          size="small"
                          variant="outlined"
                          label={
                            <Trans i18nKey="account.profile.country" />
                          }
                          SelectProps={{ displayEmpty: true }}
                          InputLabelProps={{ shrink: true }}
                          {...fieldToTextField(props)}
                          onChange={e => {
                            props.form.handleChange(e)
                            props.form.setFieldValue('timezone', '')
                          }}

                        >
                          <MenuItem value="">
                            <em>
                              <Trans i18nKey="common.instructions.selectOption" />
                            </em>
                          </MenuItem>
                          {countries.map(c => (
                            <MenuItem key={`country-${c.id}`} value={c.id}>{c.name}</MenuItem>
                          ))}
                        </TextField>
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Field name="timezone">
                      {props => (
                        <TextField
                          fullWidth
                          select
                          margin="none"
                          size="small"
                          variant="outlined"
                          label={
                            <Trans i18nKey="account.profile.timezone" />
                          }
                          SelectProps={{ displayEmpty: true }}
                          InputLabelProps={{ shrink: true }}
                          {...fieldToTextField(props)}
                        >
                          <MenuItem value="">
                            <em>
                              <Trans i18nKey="common.instructions.selectOption" />
                            </em>
                          </MenuItem>
                          {getTimezones(values.countryCode).map(c => (
                            <MenuItem key={`country-${c.name}`} value={c.name}>{c.name}</MenuItem>
                          ))}
                        </TextField>
                      )}
                    </Field>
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
              </Form>
            )}
          </Formik>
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

const mapStateToProps = stores => ({
  emails: stores.userStore.emails,
  getProfile: stores.userStore.getProfile,
  updateProfile: stores.userStore.updateProfile,
  profile: stores.userStore.profile,
  busy: stores.userStore.busy,
})

export default compose(inject(mapStateToProps))(Profile)

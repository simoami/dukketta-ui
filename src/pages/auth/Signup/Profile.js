import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import Helmet from 'react-helmet'
import { Field, Form, Formik } from 'formik'
import { compose } from 'recompose'
import { inject } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import Button from 'components/Button'
import InputAdornment from '@material-ui/core/InputAdornment'
import { fieldToTextField } from 'core/helpers/form'
import { SignupProfileSchema } from 'core/helpers/validations'
import Typography from '@material-ui/core/Typography'
import Link from '@material-ui/core/Link'
// import CardHeader from '@material-ui/core/CardHeader'
import PasswordStrength from 'components/PasswordStrength'
import { Divider } from '@material-ui/core'
import EmptyState from 'components/EmptyState'
import EmailSentImage from 'components/SvgIcons/EmptyStates/EmailSent'
import NotificationBar from 'components/NotificationBar'
import { useTranslation, Trans } from 'react-i18next'
import { extractError } from 'core/helpers/common'
// import ProfileAvatar from './ProfileAvatar'

const useStyles = makeStyles(theme => ({
  container: {
    display: 'flex',
    flexGrow: 1,
    alignItems: 'center',
    height: '100%',
    justifyContent: 'center',
  },
  form: {
    paddingLeft: 100,
    paddingRight: 100,
    paddingBottom: 125,
    flexBasis: 700,
    boxSizing: 'border-box',
    [theme.breakpoints.down('sm')]: {
      paddingLeft: theme.spacing(2),
      paddingRight: theme.spacing(2),
    },
  },
  avatarHeader: {
    padding: 0,
  },
  error: {
  },
}))

const Profile = ({ register }) => {
  const classes = useStyles()
  const [stepComplete, setStepComplete] = useState(false)
  const [error, setError] = useState(null)
  const { t } = useTranslation()
  const onSubmit = useCallback(async (values, { setSubmitting }) => {
    setError(null)
    try {
      await register(values)
      setSubmitting(false)
      setStepComplete(true)
    } catch (err) {
      if (err.response && [400, 409].includes(err.response.status)) {
        setError(extractError(err))
      }
      setSubmitting(false)
    }
  }, [register])

  const initialValues = {
    email: '',
    name: '',
    password: '',
    avatar: '',
  }

  const emptyStateProps = {
    header: 'Check your email',
    description: 'Weʼve sent you a special link to complete your registration and activate your account.',
    image: <EmailSentImage />,
    imageWidth: 167,
    imageHeight: 88,
  }

  return (
    <>
      <Helmet title="Welcome to Dukketta" />
      <div className={classes.container}>
        {stepComplete && <EmptyState {...emptyStateProps} />}
        {!stepComplete && (
          <Formik
            initialValues={initialValues}
            validationSchema={SignupProfileSchema()}
            onSubmit={onSubmit}
          >
            {({ dirty, isValid, isSubmitting }) => (
              <Form className={classes.form}>
                <Grid
                  container
                  spacing={2}
                >
                  <Grid item xs={12}>
                    <Typography variant="h5" paragraph>
                      <Trans i18nKey="signup.step1.title" />
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <NotificationBar
                      type="error"
                      disableGutters
                      message={error}
                      effect="scale"
                    />
                  </Grid>
                  {/* <Grid item xs={12}>
                <Field name="avatar">
                  {props => (
                    <CardHeader
                      className={classes.avatarHeader}
                      avatar={
                        <ProfileAvatar
                          id={props.field.name}
                          aria-label="Avatar"
                        />
                      }
                      title={
                        <>
                          <Typography component="a" href="#" variant="body2">
                            <label htmlFor={props.field.name}>
                              <Trans i18nKey="signup.step1.uploadAvatar" />
                            </label>
                          </Typography>
                          <br />
                          <Typography variant="caption">
                            <Trans i18nKey="signup.step1.uploadAvatar.description" />
                          </Typography>
                        </>
                      }
                    />
                  )}
                </Field>
              </Grid> */}
                  <Grid item xs={12}>
                    <Field name="name">
                      {props => (
                        <TextField
                          fullWidth
                          margin="none"
                          variant="outlined"
                          color="secondary"
                          label={
                            <Trans i18nKey="signup.step1.name" />
                          }
                          placeholder={t('signup.step1.namePlaceholder')}
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12}>
                    <Field name="email">
                      {props => (
                        <TextField
                          fullWidth
                          margin="none"
                          variant="outlined"
                          color="secondary"
                          label={
                            <Trans i18nKey="signup.step1.email" />
                          }
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12}>
                    <Field name="password">
                      {props => (
                        <PasswordStrength
                          value={String(props.field.value)}
                          onStrengthCheck={({ valid }) => {
                            // this.validPassword = valid
                          }}
                          render={({ value, StrengthCaption }) => (
                            <TextField
                              fullWidth
                              margin="none"
                              type="password"
                              variant="outlined"
                              color="secondary"
                              label={
                                <Trans i18nKey="signup.step1.password" />
                              }
                              helperText="We recommend at least 6 characters with one or more uppercase, one or more lowercase, one or more numbers, one or more special characters. Avoid common words"
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment position="end" disableTypography>
                                    {value && StrengthCaption}
                                  </InputAdornment>
                                ),
                              }}
                              {...fieldToTextField(props, {
                                helperText: t('signup.step1.password.instructions'),
                              })}
                            />
                          )}
                        />
                      )}
                    </Field>
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      fullWidth
                      variant="contained"
                      color="secondary"
                      type="submit"
                      size="large"
                      busy={isSubmitting}
                      disabled={!isValid || !dirty || isSubmitting}
                    >
                      <Trans i18nKey="common.actions.continue" />
                    </Button>
                  </Grid>
                  <Grid item xs={12}><Divider /></Grid>
                  <Grid item xs={12}>
                    <Typography variant="caption">
                      By continuing, you agree to the <Link color="secondary" href="/terms">Terms of Service</Link> and <Link color="secondary" href="/terms">Privacy Policy</Link>.
                    </Typography>
                  </Grid>

                </Grid>
              </Form>
            )}
          </Formik>
        )}
      </div>
    </>
  )
}

Profile.propTypes = {
  register: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  register: stores.authStore.register,
})

export default compose(
  inject(mapStateToProps)
)(Profile)

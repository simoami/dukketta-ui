import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { Redirect } from 'react-router-dom'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import { LoginSchema } from 'core/helpers/validations'
import { fieldToTextField } from 'core/helpers/form'
import { getQueryParam } from 'core/helpers/common'
// Components
import { Formik, Form, Field } from 'formik'
import TextField from '@material-ui/core/TextField'
import InputAdornment from '@material-ui/core/InputAdornment'
import IconButton from '@material-ui/core/IconButton'
import Visibility from '@material-ui/icons/Visibility'
import VisibilityOff from '@material-ui/icons/VisibilityOff'
import Typography from '@material-ui/core/Typography'
import Link from '@material-ui/core/Link'
import Button from 'components/Button'
import SecurityProtectionDialog from 'components/SecurityProtectionDialog'
/* component styles */
import { useLocalStorage } from 'core/helpers/hooks'
import { Alert } from '@material-ui/lab'
import { Trans, useTranslation } from 'react-i18next'

function getErrorMessage(error) {
  const {
    response: { status, data },
  } = error
  switch (status) {
    case 401:
      if (data.locked) {
        return <Trans i18nKey="login.error.accountLocked" />
      } else if (data.attemptsLeft <= 3) {
        return <Trans id="login.error.attemptsLeft" values={{ count: data.attemptsLeft }} />
      } else {
        return <Trans i18nKey="login.error.invalidCreds" />
      }
    case 403:
      if (data && data.message === 'email-not-verified') {
        return <Trans i18nKey="login.error.emailNotVerified" />
      } else {
        return data ? data.message : error.message
      }
    case 404:
      return <Trans i18nKey="login.error.notFound" />
    case 409:
      if (data && data.message === 'missing-password') {
        return <Trans i18nKey="login.error.missingPassword" />
      }
      return <Trans i18nKey="login.error.notFound" />
    default:
      return data.message
  }
}

const useStyles = makeStyles((theme) => ({
  form: {
    marginTop: '-10%',
    paddingLeft: 100,
    paddingRight: 100,
    flexBasis: 700,
    boxSizing: 'border-box',
    [theme.breakpoints.down('sm')]: {
      paddingLeft: theme.spacing(2),
      paddingRight: theme.spacing(2),
    },
  },
  title: {
    marginBottom: theme.spacing(3),
  },
  footer: {
    ...theme.typography.body2,
    color: theme.standards.colors.gray[700],
    marginTop: theme.spacing(1.5),
    textAlign: 'center',
    '& > div': {
      '&:first-child': {
        display: 'flex',
        justifyContent: 'space-between',
      },
    },
  },
  securityLink: {
    marginTop: theme.spacing(4),
  },
}))

const LoginPage = ({ profile, getProfile, loginWithEmailPassword, viewStore }) => {
  const classes = useStyles()
  const { t } = useTranslation()
  const [showPassword, setShowPassword] = useState(false)
  const [securityDialogShown, setSecurityDialogShown] = useState(false)
  const [error, setError] = useState(null)
  const [redirectTo, setRedirectTo] = useState(null)
  const [, set2FAToken] = useLocalStorage('2faToken')
  const initialValues = {
    username: '',
    password: '',
  }

  const handleSubmit = useCallback(
    async (values, { setSubmitting }) => {
      try {
        setError(null)
        const tokens = await loginWithEmailPassword(values.username, values.password)
        if (tokens.twoFactorToken) {
          // show 2FA auth
          set2FAToken(tokens.twoFactorToken)
          setRedirectTo('/auth/2fa')
        } else {
          await getProfile()
        }
      } catch (err) {
        if (
          err.response &&
          err.response.status === 403 &&
          err.response.data.message === 'unapproved-location'
        ) {
          setRedirectTo('/errors/unapproved-location')
        } else {
          setError(err)
        }
      } finally {
        setSubmitting(false)
      }
    },
    [getProfile, loginWithEmailPassword, set2FAToken],
  )

  const onMouseDownPassword = useCallback((event) => {
    event.preventDefault()
  }, [])

  const toggleShowPassword = useCallback(() => {
    setShowPassword(!showPassword)
  }, [showPassword])

  const toggleSecurityProtectionDialog = useCallback(() => {
    setSecurityDialogShown(!securityDialogShown)
  }, [securityDialogShown])

  if (profile) {
    const nextUrl = getQueryParam('next')
    if (nextUrl) {
      window.location.replace(nextUrl)
      return null
    }
    return <Redirect to="/switch-team" />
  }

  if (redirectTo) {
    return <Redirect to={redirectTo} />
  }

  return (
    <Observer>
      {() => (
        <>
          <Formik
            initialValues={initialValues}
            validationSchema={LoginSchema()}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className={classes.form} autoComplete="on">
                <Typography variant="h5" className={classes.title}>
                  <Trans i18nKey="login.title" />
                </Typography>
                {error && (
                  <Alert severity="error">
                    <div>{getErrorMessage(error)}</div>
                  </Alert>
                )}
                <Field name="username">
                  {(props) => (
                    <TextField
                      id={props.field.name}
                      fullWidth
                      variant="outlined"
                      color="secondary"
                      margin="normal"
                      autoComplete="username"
                      autoFocus
                      className="text-md"
                      label={<Trans i18nKey="login.email.label" />}
                      placeholder={t('common.instructions.provideEmail')}
                      {...fieldToTextField(props)}
                    />
                  )}
                </Field>
                <Field name="password">
                  {(props) => (
                    <TextField
                      id={props.field.name}
                      type={showPassword ? 'text' : 'password'}
                      fullWidth
                      variant="outlined"
                      color="secondary"
                      margin="normal"
                      autoComplete="password"
                      className="text-md"
                      label={<Trans i18nKey="login.password.label" />}
                      placeholder={t('common.instructions.providePassword')}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label="Toggle password visibility"
                              onClick={toggleShowPassword}
                              onMouseDown={onMouseDownPassword}
                            >
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      {...fieldToTextField(props)}
                    />
                  )}
                </Field>
                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  color="secondary"
                  size="large"
                  className="mt20"
                  busy={isSubmitting}
                >
                  <Trans i18nKey="login.actions.logIn" />
                </Button>

                <footer className={classes.footer}>
                  <div>
                    <span>
                      <Trans i18nKey="login.actions.noAccount" />
                      &nbsp;
                      <Link color="secondary" href="/auth/signup">
                        <Trans i18nKey="login.actions.getStarted" />
                      </Link>
                    </span>
                    <span>
                      <Link color="secondary" href="/auth/recover">
                        <Trans i18nKey="login.actions.forgotPassword" />
                      </Link>
                    </span>
                  </div>
                  <div>
                    <Button
                      color="secondary"
                      className={classes.securityLink}
                      onClick={toggleSecurityProtectionDialog}
                    >
                      <Trans i18nKey="login.actions.securityProtection" />
                    </Button>
                  </div>
                </footer>
                <SecurityProtectionDialog
                  open={securityDialogShown}
                  onClose={toggleSecurityProtectionDialog}
                />
              </Form>
            )}
          </Formik>
        </>
      )}
    </Observer>
  )
}

LoginPage.propTypes = {
  viewStore: PropTypes.object.isRequired,
  loginWithEmailPassword: PropTypes.func.isRequired,
  profile: PropTypes.object,
  getProfile: PropTypes.func,
}

const mapStateToProps = (stores) => ({
  viewStore: stores.viewStore,
  loginWithEmailPassword: stores.authStore.loginWithEmailPassword,
  profile: stores.userStore.profile,
  getProfile: stores.userStore.getProfile,
})
export default compose(inject(mapStateToProps))(LoginPage)

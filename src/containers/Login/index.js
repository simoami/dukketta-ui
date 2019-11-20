import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { Link, Redirect } from 'react-router-dom'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/styles'
import { FormattedMessage, injectIntl } from 'react-intl'
import { LoginSchema } from 'core/helpers/validations'
import { fieldToTextField } from 'core/helpers/form'
import { getQueryParam } from 'core/helpers/common'
// Components
import { Formik, Form, Field } from 'formik'
import Paper from '@material-ui/core/Paper'
import TextField from '@material-ui/core/TextField'
import InputAdornment from '@material-ui/core/InputAdornment'
import IconButton from '@material-ui/core/IconButton'
import Visibility from '@material-ui/icons/Visibility'
import VisibilityOff from '@material-ui/icons/VisibilityOff'
import Typography from '@material-ui/core/Typography'
import Logo from 'components/Logo'
import NotificationBar from 'components/NotificationBar'
import Button from 'components/Button'
import SecurityProtectionDialog from 'components/SecurityProtectionDialog'
/* component styles */
import { styles } from './styles.scss'

const useStyles = makeStyles(theme => ({
}))

function getErrorMessage (error) {
  if (error.statusCode === 401) {
    if (error.locked) {
      return <FormattedMessage id="login.error.accountLocked" />
    } else if (error.attemptsLeft <= 3) {
      return (
        <FormattedMessage
          id="login.error.attemptsLeft"
          values={{ count: error.attemptsLeft }}
        />
      )
    } else {
      return <FormattedMessage id="login.error.invalidCreds" />
    }
  }
  return error.message
}
const LoginPage = ({ viewStore, authStore, profile, getProfile, intl }) => {
  const [showPassword, setShowPassword] = useState(false)
  const [securityDialogShown, setSecurityDialogShown] = useState(false)

  const classes = useStyles()
  const initialValues = {
    email: '',
    password: '',
  }

  useEffect(() => {
    viewStore.hideLoadingMask()
  }, [])

  const onSubmit = async (values, { setSubmitting }) => {
    try {
      await authStore.login(values.email, values.password)
      await getProfile()
      setSubmitting(false)
    } catch (err) {
      setSubmitting(false)
    }
  }

  const onMouseDownPassword = event => {
    event.preventDefault()
  }

  const toggleShowPassword = () => {
    setShowPassword(!showPassword)
  }

  const toggleSecurityProtectionDialog = () => {
    setSecurityDialogShown(!securityDialogShown)
  }

  if (profile) {
    const nextUrl = getQueryParam('next')
    if (nextUrl) {
      window.location.replace(nextUrl)
      return null
    }
    // return null;
    return <Redirect to="/select-account" />
  }

  return (
    <Observer>
      {() => (
        <Formik
          initialValues={initialValues}
          validationSchema={LoginSchema}
          onSubmit={onSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
              <div className={styles}>
                <Paper className="frame" elevation={10}>
                  <header>
                    <Logo dark />
                  </header>
                  {authStore.error && (
                    <NotificationBar
                      type="error"
                      message={getErrorMessage(authStore.error)}
                      effect="scale"
                    />
                  )}
                  <div className="content">
                    <Typography variant="h5">
                      <FormattedMessage id="login.title" />
                    </Typography>
                    <Field name="email">
                      {props => (
                        <TextField
                          id="email"
                          fullWidth
                          margin="normal"
                          autoComplete="username"
                          autoFocus
                          className="text-md"
                          label={<FormattedMessage id="login.email.label" />}
                          placeholder={intl.formatMessage({
                            id: 'common.instructions.provideEmail',
                          })}
                          {...fieldToTextField(props)}
                        />
                      )}
                    </Field>
                    <Field name="password">
                      {props => (
                        <TextField
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          fullWidth
                          margin="normal"
                          autoComplete="username"
                          className="text-md"
                          label={<FormattedMessage id="login.password.label" />}
                          placeholder={intl.formatMessage({
                            id: 'common.instructions.providePassword',
                          })}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  aria-label="Toggle password visibility"
                                  onClick={toggleShowPassword}
                                  onMouseDown={onMouseDownPassword}
                                >
                                  {showPassword ? (
                                    <VisibilityOff />
                                  ) : (
                                    <Visibility />
                                  )}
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
                      color="primary"
                      size="large"
                      className={`${classes.button} action-button mt20`}
                      busy={isSubmitting}
                    >
                      <FormattedMessage id="login.actions.logIn" />
                    </Button>
                  </div>
                  <footer>
                    <div>
                      <span>
                        <Link to="/recover-password">
                          <FormattedMessage id="login.actions.forgotPassword" />
                        </Link>
                      </span>
                      {/* <span>
                        <FormattedMessage id="login.actions.noAccount" />{' '}
                        <Link to="/signup">
                          <FormattedMessage id="login.actions.getStarted" />
                        </Link>
                      </span> */}
                    </div>
                    <div>
                      <Link to="#" onClick={toggleSecurityProtectionDialog}>
                        <FormattedMessage id="login.actions.securityProtection" />
                      </Link>
                    </div>
                  </footer>
                </Paper>
                <SecurityProtectionDialog
                  open={securityDialogShown}
                  onClose={toggleSecurityProtectionDialog}
                />
              </div>
            </Form>
          )}
        </Formik>
      )}
    </Observer>
  )
}

LoginPage.propTypes = {
  viewStore: PropTypes.object.isRequired,
  authStore: PropTypes.object.isRequired,
  profile: PropTypes.object,
  getProfile: PropTypes.func,
  intl: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  authStore: stores.authStore,
  profile: stores.userStore.profile,
  getProfile: stores.userStore.getProfile,
})
export default compose(
  inject(mapStateToProps),
  injectIntl
)(LoginPage)

import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { Redirect } from 'react-router-dom'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import { Login2FASchema } from 'core/helpers/validations'
import { fieldToTextField } from 'core/helpers/form'
import { getQueryParam } from 'core/helpers/common'
// Components
import { Formik, Form, Field } from 'formik'
import TextField from '@material-ui/core/TextField'
import Typography from '@material-ui/core/Typography'
import NotificationBar from 'components/NotificationBar'
import Button from 'components/Button'
/* component styles */
import { Trans, useTranslation } from 'react-i18next'
import { useLocalStorage } from 'core/helpers/hooks'
import { Link } from '@material-ui/core'

const userId = null

function getErrorMessage(error, handleAction) {
  const { response: { status, data } } = error
  switch (status) {
    case 401:
      return <Trans i18nKey="login.2fa.invalidToken" />
    default:
      // eslint-disable-next-line no-console
      console.log(data.message)
      return <Trans i18nKey="common.errors.internal" />
  }
}

const useStyles = makeStyles(theme => ({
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
  instructions: {
    marginTop: theme.spacing(2),
  },
}))

const MFALogin = ({ profile, getProfile, loginWith2FA, resendVerification, logout }) => {
  const [error, setError] = useState(null)
  const [token] = useLocalStorage('2faToken')
  const { t } = useTranslation()
  const classes = useStyles()
  const initialValues = {
    code: '',
  }

  const onSubmit = useCallback(async (values, { setSubmitting }) => {
    try {
      setError(null)
      await loginWith2FA(values.code, token)
      await getProfile()
    } catch (err) {
      setError(err)
    } finally {
      setSubmitting(false)
    }
  }, [getProfile, loginWith2FA, token])

  const handleResendVerification = useCallback(() => resendVerification(userId), [resendVerification])

  if (profile) {
    const nextUrl = getQueryParam('next')
    if (nextUrl) {
      window.location.replace(nextUrl)
      return null
    }
    return <Redirect to="/switch-team" />
  }

  return (
    <Observer>
      {() => (
        <>
          <Formik
            initialValues={initialValues}
            validationSchema={Login2FASchema()}
            onSubmit={onSubmit}
          >
            {({ isValid, isSubmitting }) => (
              <Form className={classes.form}>
                <Typography variant="h5" className={classes.title} paragraph>
                  <Trans i18nKey="login.2fa.title" />
                </Typography>
                <NotificationBar
                  type="error"
                  message={error && getErrorMessage(error, handleResendVerification)}
                  effect="scale"
                />
                <Typography variant="body1" className={classes.title}>
                  <Trans i18nKey="login.2fa.summary" />
                </Typography>
                <Field name="code">
                  {props => (
                    <TextField
                      id="email"
                      fullWidth
                      variant="outlined"
                      color="secondary"
                      margin="normal"
                      autoComplete="username"
                      autoFocus
                      className="text-md"
                      placeholder={t('Enter 6 digit code')}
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
                  disabled={!isValid || isSubmitting}
                >
                  <Trans i18nKey="login.2fa.submitLabel" />
                </Button>
                <Typography variant="subtitle1" className={classes.instructions}>
                  <Trans i18nKey="login.2fa.instructions.noDevice" />
                </Typography>
                <Typography variant="body1">
                  <Link color="secondary">
                    <Trans i18nKey="login.2fa.instructions.useBackupCodes" />
                  </Link>
                </Typography>
                <Typography variant="body1">
                  <Link href="#" color="secondary" onClick={logout}>
                    <Trans i18nKey="navigation.logout.title" />
                  </Link>
                </Typography>
              </Form>
            )}
          </Formik>
        </>
      )}
    </Observer>
  )
}

MFALogin.propTypes = {
  viewStore: PropTypes.object.isRequired,
  loginWith2FA: PropTypes.func.isRequired,
  profile: PropTypes.object,
  getProfile: PropTypes.func,
  resendVerification: PropTypes.func.isRequired,
  logout: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  loginWith2FA: stores.authStore.loginWith2FA,
  logout: stores.authStore.logout,
  profile: stores.userStore.profile,
  getProfile: stores.userStore.getProfile,
  resendVerification: stores.authStore.resendVerification,
})
export default compose(
  inject(mapStateToProps),
)(MFALogin)

import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { Link } from 'react-router-dom'
import { Formik, Form, Field } from 'formik'
import { compose } from 'recompose'
import { FormattedMessage } from 'react-intl'
import { makeStyles } from '@material-ui/core/styles'
import TextField from '@material-ui/core/TextField'
import InputAdornment from '@material-ui/core/InputAdornment'
import Typography from '@material-ui/core/Typography/Typography'
import Grid from '@material-ui/core/Grid'
import { getQueryParam } from 'core/helpers/common'
import { fieldToTextField } from 'core/helpers/form'
import { ResetPasswordSchema } from 'core/helpers/validations'
import NotificationBar from 'components/NotificationBar'
import PasswordStrength from 'components/PasswordStrength'
import Button from 'components/Button'
import CongratsImage from 'components/SvgIcons/EmptyStates/Congrats'
import EmptyState from 'components/EmptyState'

const emptyStateProps = {
  header: 'Password changed',
  description: 'Your password has been successfully updated. You can now log in with your new password.',
  animate: true,
  image: <CongratsImage />,
  imageWidth: 167,
  imageHeight: 91,
  primaryAction: (
    <Button
      variant="outlined"
      color="primary"
      component={Link}
      to="/auth/login"
    >
      Return to Login
    </Button>
  ),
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
}))

const ResetPassword = ({ resetPassword, viewStore }) => {
  const classes = useStyles()
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(null)

  const initialValues = {
    newPassword: '',
    repeatNewPassword: '',
  }

  const onSubmit = useCallback(async (values, { setSubmitting }) => {
    try {
      setError(null)
      const token = getQueryParam('token')
      if (!token) {
        return
      }
      await resetPassword(values.newPassword, token)
      setSubmitting(false)
      setSubmitted(true)
    } catch (err) {
      if (err.response) {
        const { response: { status } } = err
        if (status === 401) {
          setError('The password reset link has expired. You will need to make a new request')
        } else {
          setError(err.response.data.error)
        }
      } else {
        setError(err.message)
      }
      setSubmitting(false)
    }
  }, [resetPassword])

  return (
    <Observer>
      {() => (
        <Formik
          initialValues={initialValues}
          validationSchema={ResetPasswordSchema()}
          onSubmit={onSubmit}
        >
          {({ values, isSubmitting }) => (
            <Form className={classes.form}>
              <NotificationBar
                type="error"
                message={error}
                effect="scale"
              />
              {submitted && <EmptyState {...emptyStateProps} />}
              {!submitted && (
                <div className="content">
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <Typography variant="h5" className={classes.title}>
                        Almost there
                      </Typography>
                      <Typography variant="body1">
                        To reset your password, enter a new one below. You will be
                        logged in with your new password.
                      </Typography>
                    </Grid>
                    <Grid item xs={12}>
                      <Field name="newPassword">
                        {props => (
                          <TextField
                            fullWidth
                            margin="none"
                            type="password"
                            variant="outlined"
                            color="secondary"
                            className="text-md"
                            label={
                              <FormattedMessage id="account.password.newPassword" />
                            }
                            InputProps={{
                              endAdornment: (
                                <InputAdornment position="end" disableTypography>
                                  {values.newPassword && (
                                    <PasswordStrength
                                      value={values.newPassword}
                                    />
                                  )}
                                </InputAdornment>
                              ),
                            }}
                            placeholder="Enter your current password"
                            {...fieldToTextField(props)}
                            helperText="We recommend at least 6 characters with one or more uppercase, one or more lowercase, one or more numbers, one or more special characters. Avoid common words"
                          />
                        )}
                      </Field>
                    </Grid>

                    <Grid item xs={12}>
                      <Field name="repeatNewPassword">
                        {props => (
                          <TextField
                            fullWidth
                            margin="none"
                            type="password"
                            variant="outlined"
                            color="secondary"
                            className="text-md"
                            label={
                              <FormattedMessage id="account.password.repeatNewPassword" />
                            }
                            placeholder="Enter your new password again"
                            {...fieldToTextField(props)}
                          />
                        )}
                      </Field>
                    </Grid>
                  </Grid>
                  <Button
                    type="submit"
                    variant="contained"
                    color="secondary"
                    size="large"
                    busy={isSubmitting}
                    className={`${classes.button} action-button mt20`}
                    fullWidth
                  >
                    Reset Password
                  </Button>
                </div>
              )}
            </Form>
          )}
        </Formik>
      )}
    </Observer>
  )
}

ResetPassword.propTypes = {
  viewStore: PropTypes.object.isRequired,
  resetPassword: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  resetPassword: stores.authStore.resetPassword,
})

export default compose(inject(mapStateToProps))(ResetPassword)

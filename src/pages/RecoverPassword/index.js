import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { Formik, Form, Field } from 'formik'
import { compose } from 'recompose'
import { FormattedMessage, injectIntl } from 'react-intl'
import { makeStyles } from '@material-ui/core/styles'
import TextField from '@material-ui/core/TextField'
import Typography from '@material-ui/core/Typography/Typography'
import Link from '@material-ui/core/Link'
import Button from 'components/Button'
import NotificationBar from 'components/NotificationBar'
import { fieldToTextField } from 'core/helpers/form'
import { RecoverPasswordSchema } from 'core/helpers/validations'
import EmailSentImage from 'components/SvgIcons/EmptyStates/EmailSent'
import EmptyState from 'components/EmptyState'

const emptyStateProps = {
  header: 'Email sent',
  description: 'An email was sent to you with details to reset your password',
  image: <EmailSentImage />,
  imageWidth: 167,
  imageHeight: 88,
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
}))

const RecoverPassword = ({ intl, recoverPassword, viewStore }) => {
  const classes = useStyles()
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(null)

  const initialValues = {
    email: '',
  }

  const onSubmit = useCallback(async (values, { setSubmitting }) => {
    try {
      setError(null)
      await recoverPassword(values.email, values.password)
      setSubmitting(false)
      setSubmitted(true)
    } catch (err) {
      setError(err.message)
      setSubmitting(false)
    }
  }, [recoverPassword])

  return (
    <Observer>
      {() => (
        <Formik
          initialValues={initialValues}
          validationSchema={RecoverPasswordSchema()}
          onSubmit={onSubmit}
        >
          {({ isSubmitting }) => (
            <Form className={classes.form}>
              <NotificationBar
                type="error"
                message={error}
                effect="scale"
              />
              {submitted && <EmptyState {...emptyStateProps} />}

              {!submitted && (
                <>
                  <Typography variant="h5" className={classes.title}>
                    Trouble signing in?
                  </Typography>

                  <Typography variant="body1">
                    Don&apos;t worry, we&apos;ve got your back! Just enter your email
                    address and we&apos;ll send you a link with which you can reset
                    your password.
                  </Typography>
                  <Field name="email">
                    {props => (
                      <TextField
                        id="email"
                        fullWidth
                        variant="outlined"
                        color="secondary"
                        margin="normal"
                        autoComplete="email"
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
                  <Button
                    type="submit"
                    variant="contained"
                    color="secondary"
                    size="large"
                    busy={isSubmitting}
                    className={`${classes.button} action-button mt20`}
                    fullWidth
                  >
                    Recover Password
                  </Button>
                </>
              )}
              <footer className={classes.footer}>
                {!submitted && (
                  <div>
                    <span>
                      Don&apos;t have an account?&nbsp;
                      <Link color="secondary" href="/auth/signup">Get started</Link>
                    </span>
                    <span>
                      <Link color="secondary" href="/auth/login">Log in instead</Link>
                    </span>
                  </div>
                )}
              </footer>
            </Form>
          )}
        </Formik>
      )}
    </Observer>
  )
}

RecoverPassword.propTypes = {
  recoverPassword: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  recoverPassword: stores.authStore.recoverPassword,
})

export default compose(
  inject(mapStateToProps),
  injectIntl
)(RecoverPassword)

import React, { useState } from 'react'
// import PropTypes from 'prop-types'
import Helmet from 'react-helmet'
import { Redirect } from 'react-router-dom'
import { Field, Form, Formik } from 'formik'
import { FormattedMessage } from 'react-intl'
import { makeStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'
import TextField from '@material-ui/core/TextField'
import Button from '@material-ui/core/Button'
import InputAdornment from '@material-ui/core/InputAdornment'
import { fieldToTextField } from 'core/helpers/form'
import { AccountSetupMemberSchema } from 'core/helpers/validations'
import Typography from '@material-ui/core/Typography'
import CardHeader from '@material-ui/core/CardHeader'
import PasswordStrength from 'components/PasswordStrength'
import ProfileAvatar from './ProfileAvatar'

const useStyles = makeStyles(theme => ({
  container: {
    margin: '7vh auto',
    maxWidth: 400,
    '& a': {
      color: '#1976d2',
    },
  },
  avatarHeader: {
    padding: 0,
  },
}))

const Profile = () => {
  const classes = useStyles()
  const [stepComplete, setStepComplete] = useState(false)

  const onSubmit = (values, { setSubmitting, resetForm }) => {
    // updateProfile(values)
    new Promise(resolve => resolve())
      .finally(() => {
        setSubmitting(false)
        setStepComplete(true)
      })
  }

  const initialValues = {
    name: '',
    password: '',
    avatar: '',
  }

  const accountEmail = 'user@example.com'
  const isJoinByInvite = false

  if (stepComplete) {
    return <Redirect push to="3" />
  }
  return (
    <>
      <Helmet title="Welcome to Dukketta" />
      <Formik
        initialValues={initialValues}
        validationSchema={AccountSetupMemberSchema()}
        onSubmit={onSubmit}
      >
        {({ dirty, isValid, isSubmitting, handleReset }) => (
          <Form>
            <Grid
              container
              spacing={3}
              className={classes.container}
            >
              <Grid item xs={12}>
                <Typography variant="h5" paragraph><FormattedMessage id="account.setup.step2.title" /></Typography>
                <Typography variant="body1">
                  {isJoinByInvite
                    ? <FormattedMessage id="account.setup.step2.summary.joinInvite" values={{ email: accountEmail }} />
                    : <FormattedMessage id="account.setup.step2.summary.setupAccount" values={{ email: accountEmail }} />}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Field name="name">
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
                              <FormattedMessage id="account.setup.step2.uploadAvatar" />
                            </label>
                          </Typography>
                          <br />
                          <Typography variant="caption">
                            <FormattedMessage id="account.setup.step2.uploadAvatar.description" />
                          </Typography>
                        </>
                      }
                    />
                  )}
                </Field>
              </Grid>
              <Grid item xs={6}>
                <Field name="name">
                  {props => (
                    <TextField
                      fullWidth
                      margin="none"
                      label={
                        <FormattedMessage id="account.setup.step2.name" />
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
                          label={
                            <FormattedMessage id="account.setup.step2.password" />
                          }
                          helperText="We recommend at least 6 characters with one or more uppercase, one or more lowercase, one or more numbers, one or more special characters. Avoid common words"
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end" disableTypography>
                                {value && StrengthCaption}
                              </InputAdornment>
                            ),
                          }}
                          {...fieldToTextField(props)}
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
                  color="primary"
                  type="submit"
                  disabled={!isValid || !dirty || isSubmitting}
                >
                  <FormattedMessage id="common.actions.continue" />
                </Button>
              </Grid>

            </Grid>
          </Form>
        )}
      </Formik>
    </>
  )
}

Profile.propTypes = {}

export default Profile

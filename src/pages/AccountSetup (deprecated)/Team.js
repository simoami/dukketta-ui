import React, { useState } from 'react'
// import PropTypes from 'prop-types'
import { Helmet } from 'react-helmet'
import { Redirect } from 'react-router-dom'
import { Field, Form, Formik } from 'formik'
import { Trans } from 'react-i18next'
import { makeStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import { AccountSetupTeamSchema } from 'core/helpers/validations'
import Typography from '@material-ui/core/Typography'
import RecipientField from 'components/RecipientField'

const useStyles = makeStyles(theme => ({
  container: {
    margin: '7vh auto',
    maxWidth: 400,
    '& a': {
      color: '#1976d2',
    },
  },
}))

const Profile = () => {
  const classes = useStyles()
  const [stepComplete, setStepComplete] = useState(false)

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    // updateProfile(values)
    new Promise(resolve => resolve())
      .finally(() => {
        setSubmitting(false)
        setStepComplete(true)
      })
  }

  const initialValues = {
    emails: [],
  }

  // TODO remove hardcoded value
  // const emailSuffix = '@example.com'

  if (stepComplete) {
    return <Redirect to="4" />
  }
  return (
    <>
      <Helmet title="Welcome to Dukketta" />
      <Formik
        initialValues={initialValues}
        validationSchema={AccountSetupTeamSchema()}
        onSubmit={handleSubmit}
      >
        {({ dirty, isValid, isSubmitting, handleReset }) => (
          <Form>
            <Grid
              container
              spacing={3}
              className={classes.container}
            >
              <Grid item xs={12}>
                <Typography variant="h5" paragraph><Trans i18nKey="account.setup.step3.title" /></Typography>
              </Grid>
              <Grid item xs={12}>
                <Field name="emails">
                  {props => (
                    <RecipientField
                      fullWidth
                      label={
                        <Trans i18nKey="account.setup.step3.emailAddress" />
                      }
                      placeholder="Teammateʼs email"
                      InputLabelProps={{
                        shrink: true,
                      }}
                      onChange={v => props.form.setFieldValue(props.field.name, v)}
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
                  <Trans i18nKey="common.actions.continue" />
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

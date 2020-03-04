import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import Helmet from 'react-helmet'
import { Redirect } from 'react-router-dom'
import { Field, FieldArray, Form, Formik } from 'formik'
// import { FormattedMessage } from 'react-intl'
import { makeStyles } from '@material-ui/core/styles'
import { Button, Grid, TextField, Typography, ButtonBase, IconButton } from '@material-ui/core'
import ArrowForwardIcon from '@material-ui/icons/ArrowForward'
import InputAdornment from '@material-ui/core/InputAdornment'
import { fieldToTextField } from 'core/helpers/form'
import { InviteMembersSchema } from 'core/helpers/validations'
import EmptyState from 'components/EmptyState'
import ClearIcon from '@material-ui/icons/Clear'
// import CongratsImage from 'components/SvgIcons/EmptyStates/Congrats'
import { compose } from 'recompose'
import { inject } from 'mobx-react'

const useStyles = makeStyles(theme => ({
  container: {
    margin: '7vh auto',
    maxWidth: 400,
    '& a': {
      color: '#1976d2',
    },
  },
  linkWrapper: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  link: {
    ...theme.typography.body2,
    padding: theme.spacing(0.5),
  },
  footer: {
    paddingTop: '4rem',
  },
}))

const Team = ({ organization, inviteMembers }) => {
  const classes = useStyles()
  const [stepComplete, setStepComplete] = useState(false)

  const onSubmit = useCallback(async (values, { setSubmitting }) => {
    try {
      await inviteMembers(values, organization.subdomain)
      setSubmitting(false)
      setStepComplete(true)
    } catch (err) {
      setSubmitting(false)
    }
  }, [inviteMembers, organization.subdomain])

  const skipStep = useCallback(() => setStepComplete(true), [])

  const initialValues = {
    recipients: [''],
  }

  if (stepComplete || !organization) {
    return <Redirect to="/" />
  }
  return (
    <>
      <Helmet title="Invite team members" />
      <main id="main-content" className={classes.content}>
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={InviteMembersSchema()}
          onSubmit={onSubmit}
        >
          {({ values, dirty, isValid, isSubmitting, setFieldValue, handleSubmit }) => (
            <Form>
              {isSubmitting &&
                <EmptyState
                  isLoading
                  header="Sending invitations"
                />}

              {!isSubmitting && (
                <Grid
                  container
                  justify="center"
                  spacing={3}
                  className={classes.container}
                >
                  <Grid item xs={12}>
                    <Typography variant="h5" paragraph>
                      Invite your team and collaborate on projects
                    </Typography>
                    <Typography variant="body1" paragraph>
                      If you have a team, you can invite them to collaborate.
                      Everyone you invite will receilve a welcome email.
                    </Typography>
                    <FieldArray name="recipients">
                      {({ push, remove }) => (
                        <>
                          {/* using inline conditionals to trigger Array.map() */}
                          {values.recipients &&
                            values.recipients.length > 0 &&
                            values.recipients.map((recipient, index) => (
                              <Field key={`recipient${index}`} name={`recipients[${index}]`}>
                                {props => (
                                  <TextField
                                    fullWidth
                                    margin="dense"
                                    variant="outlined"
                                    label={`Member ${index + 1}`}
                                    id={`member-email-${index}`}
                                    placeholder="user@example.com"
                                    {...fieldToTextField(props)}
                                    InputProps={{
                                      endAdornment: (
                                        <InputAdornment position="end" disableTypography>
                                          {index > 0 && (
                                            <IconButton onClick={() => remove(index)}>
                                              <ClearIcon />
                                            </IconButton>
                                          )}
                                        </InputAdornment>
                                      ),
                                    }}

                                  />
                                )}
                              </Field>
                            ))}
                          {
                            values.recipients.length < 10 && (
                              <div className={classes.linkWrapper}>
                                <ButtonBase
                                  className={classes.link}
                                  onClick={() => push('')}
                                >
                                  + Add another email
                                </ButtonBase>
                              </div>
                            )
                          }
                        </>
                      )}

                    </FieldArray>
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <Button
                      fullWidth
                      type="submit"
                      variant="contained"
                      color="primary"
                      endIcon={<ArrowForwardIcon />}
                      disabled={isSubmitting}
                    >
                      Send invitations
                    </Button>
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      fullWidth
                      type="button"
                      variant="outlined"
                      color="primary"
                      endIcon={<ArrowForwardIcon />}
                      disabled={isSubmitting}
                      onClick={skipStep}
                    >
                      Skip this step
                    </Button>
                  </Grid>
                  {/* <Grid item xs={12}>
                  <Typography className={classes.footer}>
                    <a href="#">Want to join an existing team?</a>
                  </Typography>
                </Grid> */}
                </Grid>
              )}
            </Form>
          )}
        </Formik>
      </main>
    </>
  )
}

Team.propTypes = {
  inviteMembers: PropTypes.func.isRequired,
  getMembers: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  inviteMembers: stores.memberStore.invite,
  getMembers: stores.memberStore.list,
  organization: stores.organizationStore.item,
})

export default compose(
  inject(mapStateToProps),
)(Team)

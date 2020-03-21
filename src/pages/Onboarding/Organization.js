import React, { useEffect, useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import Helmet from 'react-helmet'
import { Field, Form, Formik } from 'formik'
import { FormattedMessage } from 'react-intl'
import EmptyState from 'components/EmptyState'
import { Button, Grid, Link, TextField, Typography, Divider, InputAdornment } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import ArrowForwardIcon from '@material-ui/icons/ArrowForward'
import { fieldToTextField } from 'core/helpers/form'
import { SetupOrgSchema } from 'core/helpers/validations'
import NotificationBar from 'components/NotificationBar'
import CongratsImage from 'components/SvgIcons/EmptyStates/Congrats'
import { extractError } from 'core/helpers/common'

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
  card: { height: '100%' },
  cardContent: {
    padding: theme.spacing(4),
  },
  footer: {
    paddingTop: '4rem',
  },
}))

const Organization = ({ profile, viewStore, createOrganization }) => {
  const classes = useStyles()

  const [complete, setComplete] = useState(false)
  // const [redirectUrl, setRedirectUrl] = useState(null)
  const [redirectUrlAfterTimer, setRedirectUrlAfterTimer] = useState(null)
  // following are used to count down a button action
  const [seconds, setSeconds] = useState(8)
  const [error, setError] = useState(null)
  const nickname = profile ? profile.nickname : ''
  const initialValues = {
    organizationName: profile ? `${nickname}'s team` : '',
    subdomain: '',
    setupMembers: false,
  }
  const onSubmit = useCallback(async (values, { setSubmitting }) => {
    setError(null)
    const name = values.organizationName || `${nickname}'s team`
    const subdomain = values.subdomain
    try {
      const organization = await createOrganization({
        name,
        subdomain,
      })
      setSubmitting(false)
      setComplete(true)
      setRedirectUrlAfterTimer(organization.baseUrl)
    } catch (err) {
      if (err.response && [400, 409, 422].includes(err.response.status)) {
        setError(extractError(err))
      }
      setSubmitting(false)
    }
  }, [createOrganization, nickname])

  // Perform a count down before a forced redirect
  useEffect(() => {
    let interval = null
    if (redirectUrlAfterTimer) {
      interval = setInterval(() => {
        if (seconds <= 0) {
          clearInterval(interval)
          window.location.href = redirectUrlAfterTimer
          return
        }
        setSeconds(seconds => seconds - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [redirectUrlAfterTimer, seconds])

  return (
    <Observer>{() => (
      <>
        <Helmet title="Set up organization" />
        <div className={classes.container}>
          {complete && (
            <EmptyState
              header="Setup complete!"
              description={`Congratulations! You are now ready to start using Dukketta. Taking you to your homepage in ${seconds}s`}
              animate
              image={<CongratsImage />}
              imageWidth={167}
              imageHeight={91}
            />
          )}
          {!complete && (
            <Formik
              enableReinitialize
              initialValues={initialValues}
              validationSchema={SetupOrgSchema()}
              onSubmit={onSubmit}
            >
              {({ dirty, errors, isValid, isSubmitting, setFieldValue, handleSubmit }) => (
                <Form className={classes.form}>
                  {/* <div
                v-else
                className="container container--size-medium container--top-20height container--bottom-20height"
              > */}
                  {isSubmitting &&
                    <EmptyState
                      isLoading
                      header="Setting up your organization"
                    />}

                  {!isSubmitting && (
                    <Grid
                      container
                      justify="center"
                      spacing={2}
                      className={classes.container}
                    >
                      <Grid item xs={12}>
                        <Typography variant="h5" paragraph>👋 Hi {nickname || 'there'}, What&apos;s the name of your company or team?</Typography>
                      </Grid>
                      <Grid item xs={12}>
                        <NotificationBar
                          type="error"
                          disableGutters
                          message={error}
                          effect="scale"
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Field name="organizationName">
                          {props => (
                            <TextField
                              fullWidth
                              id="name"
                              margin="none"
                              variant="outlined"
                              color="secondary"
                              label="Team name"
                              placeholder="Enter your organization's name"
                              {...fieldToTextField(props)}
                            />
                          )}
                        </Field>
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant="body1" paragraph>Choose a subdomain slug for easy access to your account. Or leave blank to generate one automatically</Typography>
                        <Field name="subdomain">
                          {props => (
                            <TextField
                              fullWidth
                              id="subdomain"
                              margin="none"
                              variant="outlined"
                              color="secondary"
                              label="Subdomain"
                              placeholder="Enter a unique team slug"
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment position="end" disableTypography>
                                    <Typography variant="body2">.dukketta.com</Typography>
                                  </InputAdornment>
                                ),
                              }}
                              {...fieldToTextField(props)}
                            />
                          )}
                        </Field>
                      </Grid>

                      <Grid item xs={12}>
                        <Button
                          fullWidth
                          variant="contained"
                          color="secondary"
                          size="large"
                          type="submit"
                          endIcon={<ArrowForwardIcon />}
                          disabled={Object.keys(errors).length !== 0}
                        >
                          <FormattedMessage id="common.actions.continue" />
                        </Button>
                      </Grid>
                      <Grid item xs={12}><Divider /></Grid>
                      <Grid item xs={12}>
                        <Typography variant="caption">
                          By continuing, you agree to the <Link color="secondary" href="/terms">Terms of Service</Link> and <Link color="secondary" href="/terms">Privacy Policy</Link>.
                        </Typography>
                      </Grid>

                    </Grid>
                    // <Grid
                    //   container
                    //   justify="center"
                    //   spacing={3}
                    //   className={classes.layout}
                    // >
                    //   <Grid item xs={12}>
                    //     <Typography variant="h5" paragraph>👋 Hi {nickname || 'there'}, What&apos;s the name of your company or team?</Typography>
                    //   </Grid>
                    //   <Grid item xs={12} sm={6}>
                    //     <Card className={classes.card}>
                    //       <CardContent className={classes.cardContent}>
                    //         <EmptyState
                    //           size="narrow"
                    //           header="Yes, I have a team"
                    //           description="If you have a team, you can invite them in the next step."
                    //           image={<CongratsImage />}
                    //           imageWidth={167}
                    //           imageHeight={91}
                    //         />
                    //         <Grid container spacing={3}>
                    //           <Grid item xs={12}>
                    //             <Field name="organizationName">
                    //               {props => (
                    //                 <TextField
                    //                   fullWidth
                    //                   margin="none"
                    //                   variant="outlined"
                    //                   label="Organization name"
                    //                   placeholder="Enter your organization name"
                    //                   {...fieldToTextField(props)}
                    //                 />
                    //               )}
                    //             </Field>
                    //           </Grid>
                    //           <Grid item xs={12}>
                    //             <Field name="organizationSlug">
                    //               {props => (
                    //                 <TextField
                    //                   fullWidth
                    //                   margin="none"
                    //                   variant="outlined"
                    //                   label="Organization Identifier"
                    //                   placeholder="Enter an organization identifier"
                    //                   {...fieldToTextField(props)}
                    //                 />
                    //               )}
                    //             </Field>
                    //           </Grid>
                    //           <Grid item xs={12}>
                    //             <Button
                    //               type="button"
                    //               variant="contained"
                    //               color="primary"
                    //               endIcon={<ArrowForwardIcon />}
                    //               onClick={() => {
                    //                 setFieldValue('setupMembers', true, false)
                    //                 handleSubmit()
                    //               }}
                    //             >
                    //               Setup team account
                    //             </Button>
                    //           </Grid>
                    //         </Grid>
                    //       </CardContent>
                    //     </Card>
                    //   </Grid>
                    //   <Grid item xs={12} sm={6}>
                    //     <Card className={classes.card}>
                    //       <CardContent className={classes.cardContent}>
                    //         <EmptyState
                    //           size="narrow"
                    //           header="No, I&apos;m flying solo"
                    //           description="We&apos;ll set up a one person team account for you for now. You can
                    //       invite others as you grow."
                    //           image={<CongratsImage />}
                    //           imageWidth={167}
                    //           imageHeight={91}
                    //         />
                    //         <Grid container spacing={3}>
                    //           <Grid item xs={12}>
                    //             <Button
                    //               type="submit"
                    //               variant="outlined"
                    //               color="primary"
                    //               endIcon={<ArrowForwardIcon />}
                    //             >
                    //               Setup individual account
                    //             </Button>
                    //           </Grid>
                    //         </Grid>
                    //       </CardContent>
                    //     </Card>
                    //   </Grid>
                    //   <Grid item xs={12}>
                    //     <Typography className={classes.footer}>
                    //       <a href="#">Want to join an existing team?</a>
                    //     </Typography>
                    //   </Grid>
                    // </Grid>
                  )}
                </Form>
              )}
            </Formik>
          )}
        </div>
      </>
    )}
    </Observer>
  )
}

Organization.propTypes = {
  profile: PropTypes.object,
  createOrganization: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  createOrganization: stores.organizationStore.create,
  profile: stores.userStore.profile,
})

export default compose(
  inject(mapStateToProps)
)(Organization)

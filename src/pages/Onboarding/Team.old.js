import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject } from 'mobx-react'
import { Helmet } from 'react-helmet'
import { Field, Form, Formik } from 'formik'
import { Redirect } from 'react-router-dom'
import EmptyState from 'components/EmptyState'
import { Button, Grid, TextField, Card, Typography, CardContent } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import ArrowForwardIcon from '@material-ui/icons/ArrowForward'
import { fieldToTextField } from 'core/helpers/form'
import { SetupOrgSchema } from 'core/helpers/validations'
import CongratsImage from 'components/SvgIcons/EmptyStates/Congrats'

const useStyles = makeStyles(theme => ({
  container: {
    display: 'flex',
    justifyContent: 'center',
    padding: '15vh 5vw 7vh 5vw',
    boxSizing: 'border-box',
    overflow: 'auto',
    height: '100%',
  },
  layout: {
    textAlign: 'center',
    maxWidth: 800,
  },
  card: { height: '100%' },
  cardContent: {
    padding: theme.spacing(4),
  },
  footer: {
    paddingTop: '4rem',
  },
}))

const Organization = ({ loggedIn, profile, viewStore, tokenStore, createOrganization }) => {
  const classes = useStyles()
  const [redirectUrl, setRedirectUrl] = useState(null)
  const nickname = profile ? profile.firstName : ''
  const initialValues = {
    organizationName: profile ? `${nickname}'s team` : '',
    organizationSlug: '',
    setupMembers: false,
  }
  const handleSubmit = useCallback(async (values, { setSubmitting }) => {
    setSubmitting(true)
    const name = values.organizationName || `${nickname}'s team`
    const slug = values.organizationSlug
    try {
      await createOrganization({
        name,
        slug,
      })
      setSubmitting(false)
      if (values.setupMembers) {
        // setStepComplete(true)
      } else {
        setRedirectUrl('/')
      }
      // setRedirectUrl()
    } catch (err) {
      setSubmitting(false)
    }
  }, [createOrganization, nickname])

  if (redirectUrl) {
    return <Redirect to={redirectUrl} />
  }

  // const setupOrg = useCallback(() => {
  //   this.organizationName = this.organizationName || `${nickname}'s team`
  //   this.loading = true
  //   this.$store
  //     .dispatch('settings/createOrganization', {
  //       name: this.organizationName,
  //     })
  //     .then(() => {
  //       this.$router.push('/dashboard')
  //     })
  //     .catch(() => { })
  //     .finally(() => (this.loading = false))
  // })

  return (
    <>
      <Helmet title="Welcome to Dukketta" />
      <main className={classes.container}>
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={SetupOrgSchema()}
          onSubmit={handleSubmit}
        >
          {({ dirty, isValid, isSubmitting, setFieldValue, handleSubmit }) => (
            <Form>
              {/* <div
                v-else
                className="container container--size-medium container--top-20height container--bottom-20height"
              > */}
              {isSubmitting &&
                <EmptyState
                  isLoading
                  header="Setting up your account"
                />}

              {!isSubmitting && (
                <Grid
                  container
                  justify="center"
                  spacing={3}
                  className={classes.layout}
                >
                  <Grid item xs={12}>
                    <Typography variant="h5" paragraph>👋 Hi {nickname || 'there'}, do you have a team?</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Card className={classes.card}>
                      <CardContent className={classes.cardContent}>
                        <EmptyState
                          size="narrow"
                          header="Yes, I have a team"
                          description="If you have a team, you can invite them in the next step."
                          image={<CongratsImage />}
                          imageWidth={167}
                          imageHeight={91}
                        />
                        <Grid container spacing={3}>
                          <Grid item xs={12}>
                            <Field name="organizationName">
                              {props => (
                                <TextField
                                  fullWidth
                                  margin="none"
                                  variant="outlined"
                                  label="Organization name"
                                  placeholder="Enter your organization name"
                                  {...fieldToTextField(props)}
                                />
                              )}
                            </Field>
                          </Grid>
                          <Grid item xs={12}>
                            <Field name="organizationSlug">
                              {props => (
                                <TextField
                                  fullWidth
                                  margin="none"
                                  variant="outlined"
                                  label="Organization Identifier"
                                  placeholder="Enter an organization identifier"
                                  {...fieldToTextField(props)}
                                />
                              )}
                            </Field>
                          </Grid>
                          <Grid item xs={12}>
                            <Button
                              type="button"
                              variant="contained"
                              color="primary"
                              endIcon={<ArrowForwardIcon />}
                              onClick={() => {
                                setFieldValue('setupMembers', true, false)
                                handleSubmit()
                              }}
                            >
                              Setup team account
                            </Button>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Card className={classes.card}>
                      <CardContent className={classes.cardContent}>
                        <EmptyState
                          size="narrow"
                          header="No, I&apos;m flying solo"
                          description="We&apos;ll set up a one person team account for you for now. You can
                      invite others as you grow."
                          image={<CongratsImage />}
                          imageWidth={167}
                          imageHeight={91}
                        />
                        <Grid container spacing={3}>
                          <Grid item xs={12}>
                            <Button
                              type="submit"
                              variant="outlined"
                              color="primary"
                              endIcon={<ArrowForwardIcon />}
                            >
                              Setup individual account
                            </Button>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography className={classes.footer}>
                      <a href="#">Want to join an existing team?</a>
                    </Typography>
                  </Grid>
                </Grid>
              )}
            </Form>
          )}
        </Formik>
      </main>
    </>
  )
}

Organization.propTypes = {
  loggedIn: PropTypes.bool,
  profile: PropTypes.object,
  createOrganization: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
  tokenStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  loggedIn: stores.authStore.loggedIn,
  viewStore: stores.viewStore,
  tokenStore: stores.tokenStore,
  createOrganization: stores.organizationStore.create,
  profile: stores.userStore.profile,
})

export default compose(
  inject(mapStateToProps),
)(Organization)

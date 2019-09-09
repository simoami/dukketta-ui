import React, { useEffect } from 'react';
import Typography from '@material-ui/core/Typography';
import { FormattedMessage } from 'react-intl';
import { inject, Observer } from 'mobx-react';
import { compose } from 'recompose';
import { makeStyles } from '@material-ui/styles';
import { Field, Form, Formik } from 'formik';
import { fieldToTextField } from 'core/helpers/form';
import { ProfileSchema } from 'core/helpers/validations';
import { toJson } from 'core/helpers/common';

import Grid from '@material-ui/core/Grid';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import CircularProgress from '@material-ui/core/CircularProgress';
import MenuItem from '@material-ui/core/MenuItem';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';

const useStyles = makeStyles(theme => ({
  sectionTitle: {
    marginBottom: theme.spacing(2),
    '&:not(:first-child)': {
      marginTop: theme.spacing(6)
    }
  },
  button: {
    marginRight: theme.spacing(1)
  },
  actionBar: {
    marginTop: theme.spacing(2)
  },
  verifyEmailRow: {
    display: 'flex',
    alignItems: 'center',
    marginTop: theme.spacing(2)
  },
  verifyEmailInstructions: {
    flex: 1,
    marginRight: theme.spacing(1)
  },
  checkIcon: {
    color: theme.palette.success.dark,
    marginRight: theme.spacing(1 / 2),
    background: 'white',
    borderRadius: '50%',
    width: 26,
    height: 26
  }
}));

function Profile({ profile, busy, getProfile, updateProfile, verifyEmail }) {
  const classes = useStyles();
  let action = null;

  useEffect(() => {
    !profile && getProfile();
  }, []);

  const onResend = () => {
    action = 'resend';
    verifyEmail();
  };

  const onSubmit = (values, { setSubmitting, resetForm }) => {
    updateProfile(values)
      .then(() => resetForm(values))
      .finally(() => setSubmitting(false));
  };

  const initialValues = toJson(profile);

  return (
    <Observer>
      {() => (
        <Formik
          initialValues={initialValues}
          validationSchema={ProfileSchema}
          onSubmit={onSubmit}
        >
          {({ dirty, isValid, isSubmitting, handleReset }) => (
            <Form>
              <Typography variant="h6" className={classes.sectionTitle}>
                <FormattedMessage id="account.profile.section.aboutMe" />
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Field name="firstName">
                    {props => (
                      <TextField
                        fullWidth
                        margin="none"
                        label={
                          <FormattedMessage id="account.profile.firstName" />
                        }
                        {...fieldToTextField(props)}
                      />
                    )}
                  </Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Field name="lastName">
                    {props => (
                      <TextField
                        fullWidth
                        margin="none"
                        label={
                          <FormattedMessage id="account.profile.lastName" />
                        }
                        {...fieldToTextField(props)}
                      />
                    )}
                  </Field>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Field name="title">
                    {props => (
                      <TextField
                        fullWidth
                        margin="none"
                        label={<FormattedMessage id="account.profile.title" />}
                        {...fieldToTextField(props)}
                      />
                    )}
                  </Field>
                </Grid>

                {/* <Grid item xs={12} sm={6}>
              <Field name="company">
                {props => (
                  <TextField
                    fullWidth
                    margin="none"
                    label={<FormattedMessage id="account.profile.company" />}
                    {...fieldToTextField(props)}
                  />
                )}
              </Field>
            </Grid> */}

                <Grid item xs={12} sm={6}>
                  <Field name="phone">
                    {props => (
                      <TextField
                        fullWidth
                        margin="none"
                        label={<FormattedMessage id="account.profile.phone" />}
                        {...fieldToTextField(props)}
                      />
                    )}
                  </Field>
                </Grid>
              </Grid>

              <Typography variant="h6" className={classes.sectionTitle}>
                <FormattedMessage id="account.profile.section.myPreferences" />
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Field name="language">
                    {props => (
                      <TextField
                        fullWidth
                        select
                        margin="none"
                        label={
                          <FormattedMessage id="account.profile.language" />
                        }
                        SelectProps={{ displayEmpty: true }}
                        InputLabelProps={{ shrink: true }}
                        {...fieldToTextField(props)}
                      >
                        <MenuItem value="">
                          <em>
                            <FormattedMessage id="account.profile.language.auto" />
                          </em>
                        </MenuItem>
                        <MenuItem value="en">
                          <FormattedMessage id="account.profile.language.en" />
                        </MenuItem>
                        <MenuItem value="fr">
                          <FormattedMessage id="account.profile.language.fr" />
                        </MenuItem>
                      </TextField>
                    )}
                  </Field>
                </Grid>
              </Grid>

              <Typography variant="h6" className={classes.sectionTitle}>
                <FormattedMessage id="account.profile.section.verifyAccount" />
              </Typography>

              <Typography variant="body1">
                <FormattedMessage id="account.profile.section.verifyAccount.description" />
              </Typography>

              <Grid container spacing={3}>
                {profile && profile.emailVerified && (
                  <Grid item xs={12} className={classes.verifyEmailRow}>
                    <CheckCircleIcon className={classes.checkIcon} />
                    <Typography
                      variant="body1"
                      className={classes.verifyEmailInstructions}
                    >
                      <FormattedMessage id="account.profile.verifyAccount.verified" />
                    </Typography>
                  </Grid>
                )}

                {profile && !profile.emailVerified && (
                  <Grid item xs={12} className={classes.verifyEmailRow}>
                    <Typography
                      variant="body1"
                      className={classes.verifyEmailInstructions}
                    >
                      <FormattedMessage id="account.profile.verifyAccount.instructions" />
                    </Typography>
                    <Button
                      variant="outlined"
                      color="secondary"
                      onClick={onResend}
                      className={classes.button}
                    >
                      {busy && action === 'resend' ? (
                        <CircularProgress
                          color="inherit"
                          size={24}
                          className={classes.buttonProgress}
                        />
                      ) : (
                        <FormattedMessage id="account.profile.verifyAccount.resendLink" />
                      )}
                    </Button>
                  </Grid>
                )}
              </Grid>

              <Grid container spacing={3}>
                <Grid item xs={12} className={classes.actionBar}>
                  <Button
                    color="primary"
                    onClick={handleReset}
                    className={classes.button}
                    disabled={!dirty || isSubmitting}
                  >
                    <FormattedMessage id="common.actions.reset" />
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    className={classes.button}
                    disabled={!isValid || !dirty || isSubmitting}
                  >
                    {isSubmitting ? (
                      <CircularProgress
                        color="inherit"
                        size={24}
                        className={classes.buttonProgress}
                      />
                    ) : (
                      <FormattedMessage id="common.actions.save" />
                    )}
                  </Button>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
      )}
    </Observer>
  );
}

const mapStateToProps = stores => ({
  getProfile: stores.userStore.getProfile,
  updateProfile: stores.userStore.updateProfile,
  verifyEmail: stores.userStore.verifyEmail,
  profile: stores.userStore.profile,
  busy: stores.userStore.busy
});

export default compose(inject(mapStateToProps))(Profile);

import React from 'react';
import Typography from '@material-ui/core/Typography';
import { FormattedMessage } from 'react-intl';
import { inject, observer } from 'mobx-react';
import { withStyles } from '@material-ui/core/styles';

import Grid from '@material-ui/core/Grid';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import CircularProgress from '@material-ui/core/CircularProgress';
import MenuItem from '@material-ui/core/MenuItem';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';

const styles = theme => ({
  sectionTitle: {
    marginBottom: theme.spacing.unit * 2,
    '&:not(:first-child)': {
      marginTop: theme.spacing.unit * 6
    }
  },
  button: {
    marginRight: theme.spacing.unit
  },
  actionBar: {
    marginTop: theme.spacing.unit * 2
  },
  verifyEmailRow: {
    display: 'flex',
    alignItems: 'center',
    marginTop: theme.spacing.unit * 2
  },
  verifyEmailInstructions: {
    flex: 1,
    marginRight: theme.spacing.unit
  },
  checkIcon: {
    color: theme.palette.success.dark,
    marginRight: theme.spacing.unit / 2,
    background: 'white',
    borderRadius: '50%',
    width: 26,
    height: 26
  }
});

const mapStateToProps = stores => ({
  userStore: stores.userStore,
  profile: stores.userStore.profile,
  processing: stores.userStore.processing
});

@inject(mapStateToProps)
@observer
class Profile extends React.Component {
  action = null;

  componentDidMount() {
    const { profile, userStore } = this.props;
    if (!profile.id) {
      userStore.getProfile();
    }
  }

  onChange = name => event => {
    let {
      target: { value }
    } = event;

    this.props.profile[name] = value;
    //this.isValid(name, value)
  };

  onResend = () => {
    const { userStore } = this.props;
    this.action = 'resend';
    userStore.verifyEmail();
  };

  onReset = () => {
    this.props.profile.reset();
  };

  onSave = () => {
    const { profile, userStore } = this.props;

    if (profile.isDirty) {
      this.action = 'save';
      profile.submit();
      userStore.updateProfile(profile.model);
    }
  };

  render() {
    const { classes, profile, processing } = this.props;
    const action = this.action;

    return (
      <div>
        <Typography variant="h6" className={classes.sectionTitle}>
          <FormattedMessage id="account.profile.section.aboutMe" />
        </Typography>

        <Grid container spacing={24}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              margin="none"
              label={<FormattedMessage id="account.profile.firstName" />}
              value={profile.firstName || ''}
              onChange={this.onChange('firstName')}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              margin="none"
              label={<FormattedMessage id="account.profile.lastName" />}
              value={profile.lastName || ''}
              onChange={this.onChange('lastName')}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              margin="none"
              label={<FormattedMessage id="account.profile.title" />}
              value={profile.title || ''}
              onChange={this.onChange('title')}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              margin="none"
              label={<FormattedMessage id="account.profile.company" />}
              value={profile.company || ''}
              onChange={this.onChange('company')}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              margin="none"
              label={<FormattedMessage id="account.profile.phone" />}
              value={profile.phone || ''}
              onChange={this.onChange('phone')}
            />
          </Grid>

          {/*<Grid item xs={12} sm={6}>*/}
          {/*<TextField*/}
          {/*fullWidth*/}
          {/*margin="none"*/}
          {/*label={<FormattedMessage id="account.profile.email" />}*/}
          {/*value={ profile.email || '' }*/}
          {/*onChange={this.onChange('email')}*/}
          {/*/>*/}
          {/*</Grid>*/}
        </Grid>

        <Typography variant="h6" className={classes.sectionTitle}>
          <FormattedMessage id="account.profile.section.myPreferences" />
        </Typography>

        <Grid container spacing={24}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              select
              margin="none"
              SelectProps={{ displayEmpty: true }}
              label={<FormattedMessage id="account.profile.language" />}
              InputLabelProps={{ shrink: true }}
              value={profile.language || ''}
              onChange={this.onChange('language')}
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
          </Grid>
        </Grid>

        <Typography variant="h6" className={classes.sectionTitle}>
          <FormattedMessage id="account.profile.section.verifyAccount" />
        </Typography>

        <Typography variant="body1">
          <FormattedMessage id="account.profile.section.verifyAccount.description" />
        </Typography>

        <Grid container spacing={24}>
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
                onClick={this.onResend}
                className={classes.button}
              >
                {processing && action === 'resend' ? (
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

        <Grid container spacing={24}>
          <Grid item xs={12} className={classes.actionBar}>
            <Button
              color="primary"
              onClick={this.onReset}
              className={classes.button}
              disabled={!profile.isDirty}
            >
              <FormattedMessage id="common.actions.reset" />
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={this.onSave}
              className={classes.button}
              disabled={!profile.isDirty}
            >
              {processing && action === 'save' ? (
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
      </div>
    );
  }
}

export default withStyles(styles)(Profile);

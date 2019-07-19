import React from 'react';
import Typography from '@material-ui/core/Typography';
import { FormattedMessage } from 'react-intl';
import { inject, observer } from 'mobx-react';
import { withStyles } from '@material-ui/core/styles';

import Grid from '@material-ui/core/Grid';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import CircularProgress from '@material-ui/core/CircularProgress';
import PasswordStrength from 'components/PasswordStrength';
import InputAdornment from '@material-ui/core/InputAdornment';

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
    alignItems: 'center'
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
  },
  fieldWrapper: {
    position: 'relative'
  }
});

const mapStateToProps = stores => ({
  userStore: stores.userStore,
  processing: stores.userStore.processing
});

@inject(mapStateToProps)
@observer
class Password extends React.Component {
  state = {
    currentPassword: '',
    currentPasswordError: null,
    newPassword: '',
    newPasswordError: null,
    repeatNewPassword: '',
    repeatNewPasswordError: null,
    dirty: false
  };

  validPassword = false;

  onChange = name => event => {
    let {
      target: { value }
    } = event;

    this.setState({ [name]: value, dirty: true });
  };

  onReset = () => {
    this.setState({
      currentPassword: '',
      currentPasswordError: null,
      newPassword: '',
      newPasswordError: null,
      repeatNewPassword: '',
      repeatNewPasswordError: null,
      dirty: false
    });
  };

  onSave = () => {
    const { currentPassword, newPassword } = this.state;
    this.setState({ submitted: true });
    if (this.validate()) {
      this.props.userStore.changePassword(currentPassword, newPassword);
      this.onReset();
    }
  };

  validate = () => {
    const { currentPassword, newPassword, repeatNewPassword } = this.state;
    const newState = {
      currentPasswordError: null,
      newPasswordError: null,
      repeatNewPasswordError: null
    };
    if (!currentPassword) {
      newState.currentPasswordError = (
        <FormattedMessage id="common.instructions.valueRequired" />
      );
    }
    if (!newPassword) {
      newState.newPasswordError = (
        <FormattedMessage id="common.instructions.valueRequired" />
      );
    }
    if (!this.validStrength) {
      newState.newPasswordError = <FormattedMessage id="weakPassword" />;
    }
    if (newPassword !== repeatNewPassword) {
      newState.repeatNewPasswordError = (
        <FormattedMessage id="Repeat password should match new password" />
      );
    }
    this.setState(newState);
    return (
      !newState.currentPasswordError &&
      !newState.newPasswordError &&
      !newState.repeatNewPasswordError
    );
  };

  render() {
    const { classes, processing } = this.props;
    const {
      currentPassword,
      currentPasswordError,
      newPassword,
      newPasswordError,
      repeatNewPassword,
      repeatNewPasswordError,
      dirty
    } = this.state;

    return (
      <div>
        <Grid container>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" className={classes.sectionTitle}>
              <FormattedMessage id="account.password.section.changePassword" />
            </Typography>

            <Grid container spacing={24}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  margin="none"
                  type="password"
                  label={
                    <FormattedMessage id="account.password.currentPassword" />
                  }
                  helperText={currentPasswordError}
                  error={Boolean(currentPasswordError)}
                  value={currentPassword}
                  onChange={this.onChange('currentPassword')}
                />
              </Grid>

              <Grid item xs={12}>
                <PasswordStrength
                  value={newPassword}
                  onStrengthCheck={({ valid }) => {
                    this.validPassword = valid;
                  }}
                  render={({ value, StrengthCaption }) => (
                    <TextField
                      fullWidth
                      margin="none"
                      type="password"
                      label={
                        <FormattedMessage id="account.password.newPassword" />
                      }
                      helperText={
                        'We recommend at least 6 characters with one or more uppercase, one or more lowercase, one or more numbers, one or more special characters. Avoid common words'
                      }
                      error={Boolean(newPasswordError)}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end" disableTypography>
                            {value && StrengthCaption}
                          </InputAdornment>
                        )
                      }}
                      value={value}
                      onChange={this.onChange('newPassword')}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  margin="none"
                  type="password"
                  label={
                    <FormattedMessage id="account.password.repeatNewPassword" />
                  }
                  helperText={repeatNewPasswordError}
                  error={Boolean(repeatNewPasswordError)}
                  value={repeatNewPassword}
                  onChange={this.onChange('repeatNewPassword')}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} md={6} />
        </Grid>

        <Grid container spacing={24}>
          <Grid item xs={12} className={classes.actionBar}>
            <Button
              color="primary"
              onClick={this.onReset}
              className={classes.button}
              disabled={!dirty}
            >
              <FormattedMessage id="common.actions.reset" />
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={this.onSave}
              className={classes.button}
              disabled={processing || !dirty}
            >
              {processing ? (
                <CircularProgress
                  color="inherit"
                  size={24}
                  className={classes.buttonProgress}
                />
              ) : (
                <FormattedMessage id="account.password.updatePassword" />
              )}
            </Button>
          </Grid>
        </Grid>
      </div>
    );
  }
}

export default withStyles(styles)(Password);

import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { inject, observer } from 'mobx-react';
import { Link, Redirect} from 'react-router-dom';
import { withStyles } from '@material-ui/core/styles';

// Components
import Paper            from '@material-ui/core/Paper';
import Button           from '@material-ui/core/Button';
import TextField        from '@material-ui/core/TextField';
import InputAdornment   from '@material-ui/core/InputAdornment';
import CircularProgress from '@material-ui/core/CircularProgress';
import { strengthIndicator, StrengthCaption } from 'components/PasswordStrength';
import Logo             from 'components/Logo';

/* component styles */
import { styles } from './styles.scss';

const styles1 = theme => ({
  buttonProgress: {
    color: theme.palette.common.white,
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  userStore: stores.userStore,
  notificationStore: stores.notificationStore,
  processing: stores.userStore.processing,
  error: stores.userStore.error
});
@inject(mapStateToProps) @observer
class ResetPassword extends Component {

  state = {
    password: '',
    repeatPassword: '',
    passwordError: '',
    repeatPasswordError: '',
    submitted: false,
    processing: false,
    processed: false
  };

  static getDerivedStateFromProps(nextProps, prevState) {

    if (prevState.processing && !nextProps.processing && !nextProps.error) {
      // transfer a `processing` transition sequence over to a `processed` state
      return {
        processed: true
      };
    }
    return {
      processing: nextProps.processing
    };
  }

  componentDidMount() {

    this.props.viewStore.hideLoadingMask();
  }

  handleChange = name => ({ target }) => {
    this.setState({
      [name]: target.value
    });
    this.isValid(name);
  };

  isValid = (name) => {
    let passwordError, repeatPasswordError;
    const value = this.state[name];
    if (name === 'password') {
      if (!value) {
        passwordError = 'Password is required';
      } else if (!this.isValidPassword(value)) {
        passwordError = 'Weak password. Must contain at least 8 characters, \
          one or more uppercase, one or more lowercase, one or more numeric, \
          one or more special characters';
      }
    }
    if (name === 'repeatPassword') {
      if (!value) {
        repeatPasswordError = 'Password is required';
      } else if (value !== this.state.password) {
        repeatPasswordError = 'Passwords do not match';
      }
    }
    this.setState({
      passwordError,
      repeatPasswordError
    });
    return !(passwordError || repeatPasswordError);
  };

  isValidPassword = (value) => {

    const strength = strengthIndicator(value);
    return strength >= 2;
  };

  getToken() {
    const parts = this.props.location.search.substr(1).split(/[&=]/);
    const idx = parts.indexOf('access_token');
    return parts[idx + 1];
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const token = this.getToken();
    if (!token) {
      return;
    }
    this.setState({
      submitted: true
    });
    const {
      password
    } = this.state;
    if (this.isValid('password') && this.isValid('repeatPassword')) {
      this.props.userStore.resetPassword(password, token);
    }
  };

  render() {

    const { loggingIn, loggedIn, classes } = this.props;
    const { password, repeatPassword, passwordError, repeatPasswordError, submitted, processed } = this.state;

    if (loggedIn) {
      // registration successful. now take user to login
      return <Redirect to="/" />
    }

    const strength = strengthIndicator(password);

    return (
      <div className={styles}>
      <Paper className="frame" elevation={10}>
        <header>
          <Logo/>
        </header>
        { processed &&
          <div className="content">
            <h2>Password changed!</h2>
            <br/>
            <h3>Your password has been successfully updated. You can now log in with your new password.</h3>
            <Button component={Link}
                    to="/login"
                    variant="contained"
                    color="primary"
                    size="large"
                    className="action-button mt20"
                    fullWidth
            >Return to Login</Button>
          </div>

        }
        {!processed &&
        <div className="content">
          <form
            ref={form => (this.loginForm = form)}
            onSubmit={this.handleSubmit}
          >

            <h3>To reset your password, enter a new one below. You will be logged in
              with your new password.</h3>

            <TextField
              name="password"
              label="New Password"
              type="password"
              autoComplete="new-password"
              autoFocus
              className="text-md"
              margin="normal"
              placeholder="Enter your password"
              helperText={"We recommend at least 6 characters with one or more uppercase, one or more lowercase, one or more numbers, one or more special characters. Avoid common words"}
              fullWidth
              InputProps={{
                endAdornment: <InputAdornment position="end" disableTypography>
                  {password && <StrengthCaption strength={strength}/>}
                </InputAdornment>
              }}
              value={password}
              error={Boolean(submitted && passwordError)}
              onChange={this.handleChange('password')}
            />
            <TextField
              name="repeatPassword"
              label="Repeat New Password"
              type="password"
              value={repeatPassword}
              autoComplete="new-password"
              className="text-md"
              margin="normal"
              placeholder="Enter your password again"
              helperText={submitted && repeatPasswordError}
              fullWidth
              error={Boolean(submitted && repeatPasswordError)}
              onChange={this.handleChange('repeatPassword')}
            />
            <Button type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    disabled={loggingIn}
                    className="mt20"
                    fullWidth
            >
              {!loggingIn ? 'Reset Password' :
                <CircularProgress color="inherit" size={24} className={classes.buttonProgress}/>}
            </Button>
          </form>
        </div>
        }
        <footer>
          {!processed &&
          <div>
            <span><Link to="/recover-password">Forgot Password?</Link></span>
            <span>Don&apos;t have an account? <Link to="/signup">Get started</Link></span>
          </div>
          }
        </footer>
      </Paper>
      </div>
    );
  }
}

ResetPassword.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles1)(ResetPassword);

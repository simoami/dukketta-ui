import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { inject, observer } from 'mobx-react';
import { Link, Redirect } from 'react-router-dom';
import { withStyles } from '@material-ui/core/styles';

// Components
import Paper from '@material-ui/core/Paper';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import CircularProgress from '@material-ui/core/CircularProgress';
import Typography from '@material-ui/core/Typography/Typography';
import Logo from 'components/Logo';
import NotificationBar from 'components/NotificationBar';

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
  processing: stores.userStore.busy,
  error: stores.userStore.error
});
@inject(mapStateToProps)
@observer
class RecoverPassword extends Component {
  state = {
    email: '',
    emailError: '',
    submitted: false,
    processing: false,
    processed: false
  };

  static getDerivedStateFromProps(nextProps, prevState) {
    if (prevState.busy && !nextProps.busy && !nextProps.error) {
      // transfer a `processing` transition sequence over to a `processed` state
      return {
        processed: true
      };
    }
    return {
      processing: nextProps.busy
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

  isValid = name => {
    let emailError;
    const value = this.state[name];
    if (name === 'email') {
      if (!value) {
        emailError = 'Email is required';
      } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)) {
        emailError = 'Invalid email address';
      }
    }
    this.setState({
      emailError
    });
    return !emailError;
  };

  handleSubmit = e => {
    e.preventDefault();
    const { email } = this.state;
    if (this.isValid('email')) {
      this.props.userStore.recoverPassword(email);
      this.setState({
        submitted: true
      });
    }
  };

  render() {
    const { classes, userStore, error } = this.props;
    const { loading, loggedIn } = userStore;
    const { email, emailError, submitted, processed } = this.state;

    if (loggedIn) {
      // registration successful. now take user to login
      return <Redirect to="/" />;
    }

    return (
      <div className={styles}>
        <Paper className="frame" elevation={10}>
          <header>
            <Logo />
          </header>
          {error && (
            <NotificationBar
              type="error"
              message={'User not found'}
              effect="scale"
            />
          )}

          {processed && (
            <div className="content">
              <Typography variant="h6">Email sent!</Typography>
              <br />
              <Typography variant="body1">
                An email was sent to you with details to reset your password.
              </Typography>
            </div>
          )}

          {!processed && (
            <div className="content">
              <form
                ref={form => (this.loginForm = form)}
                onSubmit={this.handleSubmit}
              >
                <Typography variant="h5" paragraph>
                  Trouble signing in?
                </Typography>

                <Typography variant="body1">
                  Don't worry, we've got your back! Just enter your email
                  address and we'll send you a link with which you can reset
                  your password.
                </Typography>

                <TextField
                  id="email"
                  label="Email"
                  value={email}
                  autoComplete="username"
                  autoFocus
                  className="text-md"
                  margin="normal"
                  helperText={submitted && emailError}
                  fullWidth
                  error={submitted && !!emailError}
                  onChange={this.handleChange('email')}
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  disabled={loading}
                  className="action-button mt20"
                  fullWidth
                >
                  {!loading ? (
                    'Recover Password'
                  ) : (
                    <CircularProgress
                      color="inherit"
                      size={24}
                      className={classes.buttonProgress}
                    />
                  )}
                </Button>
              </form>
            </div>
          )}
          <footer>
            {!processed && (
              <div>
                <span>
                  Don&apos;t have an account?{' '}
                  <Link to="/signup">Get started</Link>
                </span>
                <span>
                  <Link to="/login">Log in instead</Link>
                </span>
              </div>
            )}
          </footer>
        </Paper>
      </div>
    );
  }
}

RecoverPassword.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles1)(RecoverPassword);

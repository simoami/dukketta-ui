import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { userActions } from 'core/actions';
import { Link, Redirect } from 'react-router-dom';
import { withStyles } from 'material-ui/styles';

// Components
import Paper from 'material-ui/Paper';
import Button from 'material-ui/Button';
import TextField from 'material-ui/TextField';
import { CircularProgress } from 'material-ui/Progress';
import Logo from 'components/Logo';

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

class RecoverPassword extends Component {
  constructor(props) {
    super(props);

    this.state = {
      password: '',
      repeatPassword: '',
      passwordError: '',
      repeatPasswordError: '',
      submitted: false
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.isValid = this.isValid.bind(this);
  }
  handleChange = name => event => {
    const {
      value
    } = event.target;
    this.setState({
      [name]: value
    });
    this.isValid(name);
  }
  isValid(name) {
    let passwordError, repeatPasswordError;
    const value = this.state[name];
    if (name === 'password') {
      if (!value) {
        passwordError = 'Password is required';
      } else if (!/(?=^.{8,}$)(?=.*\d)(?=.*[!@#$%^&*]+)(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/i.test(value)) {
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
  }
  handleSubmit(e) {
    e.preventDefault();
    this.setState({
      submitted: true
    });
    const {
      password
    } = this.state;
    const {
      dispatch
    } = this.props;
    if (this.isValid('password') && this.isValid('repeatPassword')) {
      dispatch(userActions.resetPassword(password));
    }
  }

  render() {

    const { loggingIn, loggedIn, classes } = this.props;
    const { password, repeatPassword, passwordError, repeatPasswordError, submitted } = this.state;

    if (loggedIn) {
      // registration successful. now take user to login
      return <Redirect to="/" />
    }

    return (
      <div className={styles}>
      <Paper className="frame" elevation={10}>
        <header>
          <Logo/>
        </header>
        <form
            ref={ form => (this.loginForm = form) }
            onSubmit={ this.handleSubmit }
          >
          <div className="content">

            <h2>To reset your password, enter a new one below. You will be logged in
    with your new password.</h2>

            <TextField
              name="password"
              label="New Password"
              type="password"
              value={password}
              margin="normal"
              placeholder="Enter your password"
              helperText={submitted && passwordError}
              fullWidth
              error={submitted && passwordError}
              onChange={this.handleChange('password')}
            />
            <TextField
              name="repeatPassword"
              label="Repeat New Password"
              type="password"
              value={repeatPassword}
              margin="normal"
              placeholder="Enter your password again"
              helperText={submitted && repeatPasswordError}
              fullWidth
              error={submitted && repeatPasswordError}
              onChange={this.handleChange('repeatPassword')}
            />
            <Button type="submit"
              raised
              color="primary"
              size="large"
              disabled={loggingIn}
              className="action-button mt20"
              fullWidth
            >
              {!loggingIn ? 'Reset Password' : <CircularProgress size={24} className={classes.buttonProgress} />}
            </Button>
          </div>
        </form>
        <footer>
          <div>
            <span><Link to="/recover-password">Forgot Password?</Link></span>
            <span>Don&apos;t have an account? <Link to="/signup">Get started</Link></span>
          </div>
        </footer>
      </Paper>
      </div>
    );
  }
}

// function mapStateToProps(state) {
//   const { loggingIn, loggedIn } = state.authentication;
//
//   return {
//     loggingIn,
//     loggedIn
//   };
// }

RecoverPassword.propTypes = {
  classes: PropTypes.object.isRequired
};

export default connect(null)(withStyles(styles1)(RecoverPassword));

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
import NotificationBar from 'components/NotificationBar'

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

class SignupPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: {
        email: '',
        password: '',
        firstName: '',
        lastName: ''
      },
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
    const {
      user
    } = this.state;
    this.setState({
      user: {
        ...user,
        [name]: value
      }
    });
    this.isValid(name);
  }
  isValid(name) {
    let emailError, passwordError, firstNameError, lastNameError;
    const value = this.state.user[name];
    if (name === 'email') {
      if (!value) {
        emailError = 'Email is required';
      } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)) {
        emailError = 'Invalid email address';
      }
    }
    if (name === 'password') {
      if (!value) {
        passwordError = 'Password is required';
      } else if (!/(?=^.{6,}$)(?=.*\d)(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/i.test(value)) {
        passwordError = 'Weak password. Must contain at least 6 characters, \
          one or more uppercase, one or more lowercase, one or more numeric';
      }
      // } else if (!/(?=^.{8,}$)(?=.*\d)(?=.*[!@#$%^&*]+)(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/i.test(value)) {
      //   passwordError = 'Weak password. Must contain at least 8 characters, \
      //     one or more uppercase, one or more lowercase, one or more numeric, \
      //     one or more special characters';
      // }
    }
    if (name === 'firstName') {
      if (!value) {
        firstNameError = 'First name is required';
      }
    }
    if (name === 'lastName') {
      if (!value) {
        lastNameError = 'Last name is required';
      }
    }
    this.setState({
      emailError,
      passwordError,
      firstNameError,
      lastNameError
    });
    return !emailError && !passwordError && !firstNameError && !lastNameError;
  }
  handleSubmit(e) {
    e.preventDefault();
    this.setState({
      submitted: true
    });
    const {
      user
    } = this.state;
    const {
      dispatch
    } = this.props;
    if (this.isValid('email') && this.isValid('firstName')
        && this.isValid('lastName') && this.isValid('password')) {
      dispatch(userActions.register(user));
    }
  }

  render() {

    const { registering, registered, alert, classes } = this.props;
    const { user, emailError, passwordError, firstNameError, lastNameError, submitted } = this.state;

    // if registration is successful, take user to login
    if (registered) { return <Redirect to="/login" /> }

    return (
      <div className={styles}>
      <Paper className="frame" elevation={10}>
        <header>
          <Logo/>
        </header>
        { alert.message &&
          <NotificationBar type={alert.type} message={ alert.message } effect="scale" />
        }
        <form
            ref={ form => (this.loginForm = form) }
            onSubmit={ this.handleSubmit }
          >
          <div className="content">

            <h1>Start using Dukketta!</h1>

            <TextField
              id="email"
              autoComplete="username"
              label="Email"
              value={user.email}
              margin="normal"
              placeholder="Enter your email"
              helperText={submitted && emailError}
              fullWidth
              error={submitted && !!emailError}
              onChange={this.handleChange('email')}
            />
            <div className="row">
            <TextField
              id="firstName"
              autoComplete="given-name"
              label="First"
              value={user.firstName}
              margin="normal"
              placeholder="Enter your first name"
              helperText={submitted && firstNameError}
              error={submitted && !!firstNameError}
              onChange={this.handleChange('firstName')}
            />
            <span className="spacer"/>
            <TextField
              id="lastName"
              autoComplete="family-name"
              label="Last"
              value={user.lastName}
              margin="normal"
              placeholder="Enter your last name"
              helperText={submitted && lastNameError}
              error={submitted && !!lastNameError}
              onChange={this.handleChange('lastName')}
            />
            </div>
            <TextField
              id="password"
              autoComplete="new-password"
              label="Password"
              type="password"
              value={user.password}
              margin="normal"
              placeholder="Enter your password"
              helperText={submitted && passwordError}
              fullWidth
              error={submitted && !!passwordError}
              onChange={this.handleChange('password')}
            />
            <Button
              type="submit"
              raised
              color="primary"
              size="large"
              disabled={registering}
              className="action-button mt20"
              fullWidth
            >
              {!registering ? 'Sign Up' : <CircularProgress size={24} className={classes.buttonProgress} />}
            </Button>
          </div>
        </form>
        <footer>
          <div>
            Already have an account? <Link to="/login">Login here</Link>
          </div>
          <div>
            By clicking ‘Sign up’, I agree to Dukketta’s <Link to="/terms">Terms of Service</Link>
          </div>
        </footer>
      </Paper>
      </div>
    );
  }
}

function mapStateToProps(state) {
  const { registering, registered } = state.registration;
  const { alert } = state;
  return {
    registering,
    registered,
    alert
  };
}

SignupPage.propTypes = {
  classes: PropTypes.object.isRequired
};

export default connect(mapStateToProps)(withStyles(styles1)(SignupPage));

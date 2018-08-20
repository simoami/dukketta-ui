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
import Logo from 'components/Logo';
import NotificationBar from 'components/NotificationBar'
import InputAdornment from '@material-ui/core/InputAdornment';
import { strengthIndicator, StrengthCaption } from 'components/PasswordStrength';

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
  userStore: stores.userStore,
  notificationStore: stores.notificationStore,
  viewStore: stores.viewStore,
  registering: stores.userStore.registering,
  registered: stores.userStore.registered,
  error: stores.entityStore.error
});
@inject(mapStateToProps)
@observer
class SignupPage extends Component {

  state = {
    user: {
      email: '',
      password: '',
      firstName: '',
      lastName: ''
    },
    submitted: false
  };

  componentDidMount() {

    this.props.viewStore.hideLoadingMask();
  }

  handleChange = name => ({ target }) => {
    const {
      user
    } = this.state;
    this.setState({
      user: {
        ...user,
        [name]: target.value
      }
    });
    this.isValid(name);
  };

  isValid = (name) => {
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
      } else if (!this.isValidPassword(value)) {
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
  };

  handleSubmit = e => {
    e.preventDefault();
    this.setState({
      submitted: true
    });
    const {
      user
    } = this.state;
    if (this.isValid('email') && this.isValid('firstName')
        && this.isValid('lastName') && this.isValid('password')) {
      this.props.userStore.register(user);
    }
  };

  isValidPassword = (value) => {

    const strength = strengthIndicator(value);
    return strength >= 2;
  };

  render() {

    const { registering, registered, userStore, classes } = this.props;
    const { user, emailError, passwordError, firstNameError, lastNameError, submitted } = this.state;

    // if registration is successful, take user to login
    if (registered) { return <Redirect to="/login" /> }

    const strength = strengthIndicator(user.password);

    return (
      <div className={styles}>
      <Paper className="frame" elevation={10}>
        <header>
          <Logo/>
        </header>
        { userStore.error &&
          <NotificationBar type="error" message={ userStore.error } effect="scale" />
        }
        <form
            ref={ form => (this.loginForm = form) }
            onSubmit={ this.handleSubmit }
          >
          <div className="content">

            <h1>Create an account</h1>

            <TextField
              id="email"
              autoComplete="username"
              label="Email"
              value={user.email}
              autoFocus
              className="text-md"
              margin="normal"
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
              className="text-md"
              margin="normal"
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
              className="text-md"
              margin="normal"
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
              className="text-md"
              margin="normal"
              helperText={"We recommend at least 6 characters with one or more uppercase, one or more lowercase, one or more numbers, one or more special characters. Avoid common words"}
              fullWidth
              InputProps={{
                endAdornment: <InputAdornment position="end" disableTypography>
                  {user.password && <StrengthCaption strength={strength}/>}
                </InputAdornment>
              }}
              value={user.password}
              error={submitted && !!passwordError}
              onChange={this.handleChange('password')}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              disabled={registering}
              className="action-button mt20"
              fullWidth
            >
              {!registering ? 'Sign Up' : <CircularProgress color="inherit" size={24} className={classes.buttonProgress} />}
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

// function mapStateToProps(state) {
//   const { registering, registered } = state.registration;
//   const { alert } = state;
//   return {
//     registering,
//     registered,
//     alert
//   };
// }

SignupPage.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles1)(SignupPage);

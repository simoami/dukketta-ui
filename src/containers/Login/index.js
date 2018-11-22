import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link, Redirect } from 'react-router-dom';
import { withStyles } from '@material-ui/core/styles';
import { inject, observer } from 'mobx-react';

// Components
import Paper from '@material-ui/core/Paper';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import InputAdornment                   from '@material-ui/core/InputAdornment';
import IconButton from '@material-ui/core/IconButton';
import Visibility from '@material-ui/icons/Visibility';
import VisibilityOff from '@material-ui/icons/VisibilityOff';
import CircularProgress from '@material-ui/core/CircularProgress';
import Logo from 'components/Logo';
import NotificationBar from 'components/NotificationBar'
import Typography from '@material-ui/core/Typography';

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



@inject('viewStore', 'authStore', 'notificationStore')
@observer
class LoginPage extends Component {

  state = {
    email: '',
    password: '',
    submitted: false,
    showPassword: false
  };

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
    let emailError, passwordError;
    const value = this.state[name];
    if (name === 'email') {
      if (!value) {
        emailError = 'Email is required';
      }
    }
    if (name === 'password') {
      if (!value) {
        passwordError = 'Password is required';
      }
    }
    this.setState({
      emailError,
      passwordError
    });
    return !emailError && !passwordError;
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.setState({
      submitted: true
    });
    const {
      email,
      password
    } = this.state;
    if (this.isValid('email') && this.isValid('password')) {
      this.props.authStore.login(email, password);
    }
  };

  onMouseDownPassword = event => {
    event.preventDefault();
  };

  onShowPasssword = () => {
    this.setState({ showPassword: !this.state.showPassword });
  };


  render() {

    const { classes, authStore } = this.props;
    const { email, password, emailError, passwordError, submitted, showPassword } = this.state;

    if (authStore.loggedIn) {
      // sign in successful. now take user to home
      return <Redirect to={authStore.targetUrl} />
    }

    return (
      <div className={styles}>
        <Paper className="frame" elevation={10}>
          <header>
            <Logo/>
          </header>
          { authStore.error &&
          <NotificationBar type="error" message={ 'Login Failed. Please try again' } effect="scale" />
          }
          <form
            onSubmit={ this.handleSubmit }
          >
            <div className="content">

              <Typography variant="h5">Log in to Dukketta</Typography>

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
              <TextField
                id="password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                autoComplete="current-password"
                className="text-md"
                margin="normal"
                helperText={submitted && passwordError}
                fullWidth
                error={submitted && !!passwordError}
                onChange={this.handleChange('password')}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="Toggle password visibility"
                        onClick={this.onShowPasssword}
                        onMouseDown={this.onMouseDownPassword}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                disabled={authStore.loggingIn}
                className="action-button mt20"
                fullWidth
              >
                {!authStore.loggingIn ? 'Log in' : <CircularProgress color="inherit" size={24} className={classes.buttonProgress} />}
              </Button>
            </div>
          </form>
          <footer>
            <div>
              <span><Link to="/recover-password">Forgot you password?</Link></span>
              <span>Don&apos;t have an account? <Link to="/signup">Get started</Link></span>
            </div>
          </footer>
        </Paper>
      </div>
    );
  }
}

LoginPage.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles1)(LoginPage);

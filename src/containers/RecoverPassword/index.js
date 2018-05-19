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

@inject('userStore', 'notificationStore')
@observer
class RecoverPassword extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      emailError: '',
      submitted: false
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.isValid = this.isValid.bind(this);
  }
  handleChange = name => ({ target }) => {
    this.setState({
      [name]: target.value
    });
    this.isValid(name);
  }
  isValid(name) {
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
  }
  handleSubmit(e) {
    e.preventDefault();
    this.setState({
      submitted: true
    });
    const {
      email
    } = this.state;
    if (this.isValid('email')) {
      this.props.userStore.recoverPassword(email);
    }
  }
  render() {

    const { classes, userStore } = this.props;
    const { loading, loggedIn } = userStore;
    const { email, emailError, submitted } = this.state;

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

            <h2>Type the email you used to sign up for a Dukketta account
              in order to recover your password.</h2>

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
            <Button type="submit"
              variant="raised"
              color="primary"
              size="large"
              disabled={loading}
              className="action-button mt20"
              fullWidth
            >
              {!loading ? 'Recover Password' : <CircularProgress color="inherit" size={24} className={classes.buttonProgress} />}
            </Button>
          </div>
        </form>
        <footer>
          <div>
            <span>Don&apos;t have an account? <Link to="/signup">Get started</Link></span>
            <span><Link to="/login">Log in instead</Link></span>
          </div>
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

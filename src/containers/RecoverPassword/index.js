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
      email: '',
      emailError: '',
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
    const {
      dispatch
    } = this.props;
    if (this.isValid('email')) {
      dispatch(userActions.recoverPassword(email));
    }
  }
  render() {

    const { loggedIn, loading, classes } = this.props;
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

            <h2>Enter your email address below to receive a link to reset your password.</h2>

            <TextField
              id="email"
              label="Email"
              value={email}
              margin="normal"
              placeholder="Enter your email"
              helperText={submitted && emailError}
              fullWidth
              error={submitted && !!emailError}
              onChange={this.handleChange('email')}
            />
            <Button type="submit"
              raised
              color="primary"
              size="large"
              disabled={loading}
              className="action-button mt20"
              fullWidth
            >
              {!loading ? 'Recover Password' : <CircularProgress size={24} className={classes.buttonProgress} />}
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

function mapStateToProps(state) {
  const { loading } = state.authentication;

  return {
    loading
  };
}

RecoverPassword.propTypes = {
  classes: PropTypes.object.isRequired
};

export default connect(mapStateToProps)(withStyles(styles1)(RecoverPassword));

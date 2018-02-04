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

class LoginPage extends Component {
  constructor(props) {
    super(props);
    // reset login status
    this.props.dispatch(userActions.logout());
    this.state = {
      username: '',
      password: '',
      submitted: false
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }
  handleChange = name => event => {
    const {
      value
    } = event.target;
    this.setState({
      [name]: value
    });
  }
  handleSubmit(e) {
    e.preventDefault();
    this.setState({
      submitted: true
    });
    const {
      username,
      password
    } = this.state;
    const {
      dispatch
    } = this.props;
    if (username && password) {
      dispatch(userActions.login(username, password));
    }
  }

  render() {

    const { loggingIn, loggedIn, alert, classes } = this.props;
    const { username, password, submitted } = this.state;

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
        { alert.message &&
          <NotificationBar type={alert.type} message={ alert.message } effect="scale" />
        }
        <form
            ref={ form => (this.loginForm = form) }
            onSubmit={ this.handleSubmit }
          >
          <div className="content">

            <h1>Great to see you again!</h1>

            <TextField
              id="username"
              label="Username / Email"
              value={username}
              margin="normal"
              placeholder="Enter your Username"
              helperText={(submitted && !username) ? 'Username is required' : ''}
              fullWidth
              error={submitted && !username}
              onChange={this.handleChange('username')}
            />
            <TextField
              id="password"
              label="Password"
              type="password"
              value={password}
              margin="normal"
              placeholder="Enter your Password"
              helperText={(submitted && !password) ? 'Password is required' : ''}
              fullWidth
              error={submitted && !password}
              onChange={this.handleChange('password')}
            />
            <Button type="submit"
              raised
              color="primary"
              size="large"
              disabled={loggingIn}
              className={'action-button'}
              fullWidth
            >
              {!loggingIn ? 'Log in' : <CircularProgress size={24} className={classes.buttonProgress} />}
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
  const { loggingIn, loggedIn } = state.authentication;
  const { alert } = state;

  return {
    loggingIn,
    loggedIn,
    alert
  };
}

LoginPage.propTypes = {
  classes: PropTypes.object.isRequired
};

export default connect(mapStateToProps)(withStyles(styles1)(LoginPage));

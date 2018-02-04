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
        username: '',
        password: '',
        firstName: '',
        lastName: ''
      },
      submitted: false
    };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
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
    if (user.firstName && user.lastName && user.username && user.password) {
      dispatch(userActions.register(user));
    }
  }

  render() {

    const { registering, registered, alert, classes } = this.props;
    const { user, submitted } = this.state;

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
              id="username"
              label="Email"
              value={user.username}
              margin="normal"
              placeholder="Enter your email"
              helperText={(submitted && !user.username) ? 'Username is required' : ''}
              fullWidth
              error={submitted && !user.username}
              onChange={this.handleChange('username')}
            />
            <div className="row">
            <TextField
              id="firstName"
              label="First"
              value={user.firstName}
              margin="normal"
              placeholder="Enter your first name"
              helperText={(submitted && !user.firstName) ? 'First name is required' : ''}
              error={submitted && !user.firstName}
              onChange={this.handleChange('firstName')}
            />
            <span className="spacer"/>
            <TextField
              id="lastName"
              label="Last"
              value={user.lastName}
              margin="normal"
              placeholder="Enter your last name"
              helperText={(submitted && !user.lastName) ? 'Last name is required' : ''}
              error={submitted && !user.lastName}
              onChange={this.handleChange('lastName')}
            />
            </div>
            <TextField
              id="password"
              label="Password"
              type="password"
              value={user.password}
              margin="normal"
              placeholder="Enter your password"
              helperText={(submitted && !user.password) ? 'Password is required' : ''}
              fullWidth
              error={submitted && !user.password}
              onChange={this.handleChange('password')}
            />
            <Button
              type="submit"
              raised
              color="primary"
              size="large"
              disabled={registering}
              className={'action-button'}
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
            By clicking ‘Sign up’, I agree to Dukketta’s
            <Link to="/terms">Terms of Service</Link>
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

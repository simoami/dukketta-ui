import React from 'react'
import PropTypes from 'prop-types'
import { inject, observer } from 'mobx-react'
import { Link, Redirect } from 'react-router-dom'
import { withStyles } from '@material-ui/core/styles'
import { FormattedMessage } from 'react-intl'
// Components
import Paper from '@material-ui/core/Paper'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField'
import CircularProgress from '@material-ui/core/CircularProgress'
import InputAdornment from '@material-ui/core/InputAdornment'
import Typography from '@material-ui/core/Typography/Typography'
import NotificationBar from 'components/NotificationBar'
import PasswordStrength from 'components/PasswordStrength'
import Logo from 'components/Logo'
/* component styles */
import { styles } from './styles.scss'

const styles1 = theme => ({
  buttonProgress: {
    color: theme.palette.common.white,
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12,
  },
})

const mapStateToProps = stores => ({
  userStore: stores.userStore,
  notificationStore: stores.notificationStore,
  viewStore: stores.viewStore,
  registering: stores.userStore.registering,
  registered: stores.userStore.registered,
  error: stores.entityStore.error,
})
@inject(mapStateToProps)
@observer
class SignupPage extends React.Component {
  state = {
    user: {
      email: '',
      password: '',
      firstName: '',
      lastName: '',
    },
  };

  componentDidMount () {
    this.props.viewStore.hideLoadingMask()
  }

  handleChange = name => ({ target }) => {
    const {
      user,
    } = this.state
    this.setState({
      user: {
        ...user,
        [name]: target.value,
      },
    })
  };

  validate = () => {
    const { user } = this.state
    const newState = {
      emailError: null,
      passwordError: null,
      firstNameError: null,
      lastNameError: null,
    }
    if (!user.email) {
      newState.emailError = <FormattedMessage id="common.instructions.valueRequired" />
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(user.email)) {
      newState.emailError = 'Invalid email address'
    }
    if (!user.password) {
      newState.passwordError = <FormattedMessage id="common.instructions.valueRequired" />
    } else if (!this.validPassword) {
      newState.passwordError = 'Weak password. Must contain at least 6 characters, one or more uppercase, one or more lowercase, one or more numeric'
    }
    if (!user.firstName) {
      newState.firstNameError = <FormattedMessage id="common.instructions.valueRequired" />
    }
    if (!user.lastName) {
      newState.lastNameError = <FormattedMessage id="common.instructions.valueRequired" />
    }
    this.setState(newState)
    return !newState.emailError && !newState.passwordError && !newState.firstNameError && !newState.lastNameError
  };

  handleSubmit = e => {
    e.preventDefault()

    const {
      user,
    } = this.state
    if (this.validate()) {
      this.props.userStore.register(user)
    }
  };

  render () {
    const { registering, registered, userStore, classes } = this.props
    const { user, emailError, passwordError, firstNameError, lastNameError } = this.state

    // if registration is successful, take user to login
    if (registered) { return <Redirect to="/login" /> }

    return (
      <div className={styles}>
        <Paper className="frame" elevation={10}>
          <header>
            <Logo />
          </header>
          {userStore.error &&
            <NotificationBar type="error" message={userStore.error} effect="scale" />}
          <form
            ref={form => (this.loginForm = form)}
            onSubmit={this.handleSubmit}
          >
            <div className="content">

              <Typography variant="h5">Create an account</Typography>

              <TextField
                autoComplete="username"
                label="Email"
                value={user.email}
                autoFocus
                className="text-md"
                margin="normal"
                helperText={emailError}
                fullWidth
                error={Boolean(emailError)}
                onChange={this.handleChange('email')}
              />
              <div className="row">
                <TextField
                  autoComplete="given-name"
                  label="First"
                  value={user.firstName}
                  className="text-md"
                  margin="normal"
                  helperText={firstNameError}
                  error={Boolean(firstNameError)}
                  onChange={this.handleChange('firstName')}
                />
                <span className="spacer" />
                <TextField
                  autoComplete="family-name"
                  label="Last"
                  value={user.lastName}
                  className="text-md"
                  margin="normal"
                  helperText={lastNameError}
                  error={Boolean(lastNameError)}
                  onChange={this.handleChange('lastName')}
                />
              </div>
              <PasswordStrength
                value={user.password}
                onStrengthCheck={({ valid }) => {
                  this.validPassword = valid
                }}
                render={({ value, StrengthCaption }) => (
                  <TextField
                    autoComplete="new-password"
                    label="Password"
                    type="password"
                    className="text-md"
                    margin="normal"
                    helperText="We recommend at least 6 characters with one or more uppercase, one or more lowercase, one or more numbers, one or more special characters. Avoid common words"
                    fullWidth
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end" disableTypography>
                          {value && StrengthCaption}
                        </InputAdornment>
                      ),
                    }}
                    value={value}
                    error={Boolean(passwordError)}
                    onChange={this.handleChange('password')}
                  />
                )}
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
    )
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
  classes: PropTypes.object.isRequired,
}

export default withStyles(styles1)(SignupPage)

import React from 'react'
import PropTypes from 'prop-types'
import { inject, observer } from 'mobx-react'
import { Link, Redirect } from 'react-router-dom'
import { withStyles } from '@material-ui/core/styles'
import { FormattedMessage } from 'react-intl'
// Components
import Paper from '@material-ui/core/Paper'
import TextField from '@material-ui/core/TextField'
import InputAdornment from '@material-ui/core/InputAdornment'
import Typography from '@material-ui/core/Typography/Typography'
import Button from 'components/Button'
import NotificationBar from 'components/NotificationBar'
import PasswordStrength from 'components/PasswordStrength'
import Logo from 'components/Logo'
/* component styles */
import { styles } from './styles.scss'

const styles1 = theme => ({})

const mapStateToProps = stores => ({
  userStore: stores.userStore,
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
      name: '',
    },
  };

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
      nameError: null,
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
    if (!user.name) {
      newState.nameError = <FormattedMessage id="common.instructions.valueRequired" />
    }
    this.setState(newState)
    return !newState.emailError && !newState.passwordError && !newState.nameError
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

  render() {
    const { registering, registered, userStore } = this.props
    const { user, emailError, passwordError, nameError } = this.state

    // if registration is successful, take user to login
    if (registered) { return <Redirect to="/auth/login" /> }

    return (
      <div className={styles}>
        <Paper className="frame" elevation={10}>
          <header>
            <Logo dark />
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
                  autoComplete="full-name"
                  label="Full Name"
                  value={user.name}
                  className="text-md"
                  margin="normal"
                  helperText={nameError}
                  error={Boolean(nameError)}
                  onChange={this.handleChange('name')}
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
                busy={registering}
                className="action-button mt20"
                fullWidth
              >
                Sign Up
              </Button>
            </div>
          </form>
          <footer>
            <div>
              Already have an account? <Link to="/auth/login">Login here</Link>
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
  userStore: PropTypes.object.isRequired,
  registering: PropTypes.bool,
  registered: PropTypes.bool,
  error: PropTypes.object,
}

export default withStyles(styles1)(SignupPage)

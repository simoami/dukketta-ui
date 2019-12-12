import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { inject, observer } from 'mobx-react'
import { Link, Redirect } from 'react-router-dom'
import { FormattedMessage } from 'react-intl'
import { withStyles } from '@material-ui/core/styles'
// Components
import Paper from '@material-ui/core/Paper'
import TextField from '@material-ui/core/TextField'
import InputAdornment from '@material-ui/core/InputAdornment'
import Typography from '@material-ui/core/Typography/Typography'
import PasswordStrength from 'components/PasswordStrength'
import Button from 'components/Button'
import Logo from 'components/Logo'
/* component styles */
import { styles } from './styles.scss'

const styles1 = theme => ({
})

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  userStore: stores.userStore,
  busy: stores.userStore.busy,
  error: stores.userStore.error,
})
@inject(mapStateToProps)
@observer
class ResetPassword extends Component {
  state = {
    newPassword: '',
    repeatNewPassword: '',
    newPasswordError: null,
    repeatNewPasswordError: null,
    processing: false,
    processed: false,
  };

  static getDerivedStateFromProps (nextProps, prevState) {
    if (prevState.busy && !nextProps.busy && !nextProps.error) {
      // transfer a `processing` transition sequence over to a `processed` state
      return {
        processed: true,
      }
    }
    return {
      processing: nextProps.busy,
    }
  }

  componentDidMount () {
    this.props.viewStore.hideLoadingMask()
  }

  handleChange = name => ({ target }) => {
    this.setState({
      [name]: target.value,
    })
  };

  validate = () => {
    const { newPassword, repeatNewPassword } = this.state
    const newState = {
      newPasswordError: null,
      repeatNewPasswordError: null,
    }
    if (!newPassword) {
      newState.newPasswordError = (
        <FormattedMessage id="common.instructions.valueRequired" />
      )
    }
    if (!this.validPassword) {
      newState.newPasswordError = <FormattedMessage id="weakPassword" />
    }
    if (newPassword !== repeatNewPassword) {
      newState.repeatNewPasswordError = (
        <FormattedMessage id="Repeat password should match new password" />
      )
    }
    this.setState(newState)
    return !newState.newPasswordError && !newState.repeatNewPasswordError
  };

  getToken () {
    const parts = this.props.location.search.substr(1).split(/[&=]/)
    const idx = parts.indexOf('access_token')
    return parts[idx + 1]
  }

  handleSubmit = e => {
    e.preventDefault()
    const token = this.getToken()
    if (!token) {
      return
    }
    const { newPassword } = this.state
    if (this.validate()) {
      this.props.userStore.resetPassword(newPassword, token)
    }
  };

  render () {
    const { loggingIn, loggedIn } = this.props
    const {
      newPassword,
      repeatNewPassword,
      newPasswordError,
      repeatNewPasswordError,
      processed,
    } = this.state

    if (loggedIn) {
      // registration successful. now take user to login
      return <Redirect to="/" />
    }

    return (
      <div className={styles}>
        <Paper className="frame" elevation={10}>
          <header>
            <Logo dark />
          </header>
          {processed && (
            <div className="content">
              <Typography variant="h6">Password changed!</Typography>
              <br />
              <Typography variant="body1">
                Your password has been successfully updated. You can now log in
                with your new password.
              </Typography>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                color="primary"
                size="large"
                className="action-button mt20"
                fullWidth
              >
                Return to Login
              </Button>
            </div>
          )}
          {!processed && (
            <div className="content">
              <form
                ref={form => (this.loginForm = form)}
                onSubmit={this.handleSubmit}
              >
                <Typography variant="body1">
                  To reset your password, enter a new one below. You will be
                  logged in with your new password.
                </Typography>

                <PasswordStrength
                  value={newPassword}
                  onStrengthCheck={({ valid }) => {
                    this.validPassword = valid
                  }}
                  render={({ value, StrengthCaption }) => (
                    <TextField
                      name="newPassword"
                      label="New Password"
                      type="password"
                      autoComplete="new-password"
                      autoFocus
                      className="text-md"
                      margin="normal"
                      placeholder="Enter your password"
                      helperText="We recommend at least 6 characters with one or more uppercase, one or more lowercase, one or more numbers, one or more special characters. Avoid common words"
                      fullWidth
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end" disableTypography>
                            {value && StrengthCaption}
                          </InputAdornment>
                        ),
                      }}
                      error={Boolean(newPasswordError)}
                      value={value}
                      onChange={this.handleChange('newPassword')}
                    />
                  )}
                />

                <TextField
                  fullWidth
                  name="repeatNewPassword"
                  label="Repeat New Password"
                  type="password"
                  autoComplete="new-password"
                  className="text-md"
                  margin="normal"
                  placeholder="Enter your password again"
                  helperText={repeatNewPasswordError}
                  error={Boolean(repeatNewPasswordError)}
                  value={repeatNewPassword}
                  onChange={this.handleChange('repeatNewPassword')}
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  busy={loggingIn}
                  className="mt20"
                  fullWidth
                >
                  Reset Password
                </Button>
              </form>
            </div>
          )}
        </Paper>
      </div>
    )
  }
}

ResetPassword.propTypes = {
  viewStore: PropTypes.object.isRequired,
  userStore: PropTypes.object.isRequired,
  busy: PropTypes.bool,
  error: PropTypes.object,
}

export default withStyles(styles1)(ResetPassword)

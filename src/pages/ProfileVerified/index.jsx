import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { Link } from 'react-router-dom'
import { withStyles } from '@material-ui/core/styles'
// Components
import Paper from '@material-ui/core/Paper'
import Button from '@material-ui/core/Button'
import Logo from '@/components/Logo'
import compose from '@shopify/react-compose'

const styles = () => ({
  root: {
    paddingTop: '5rem',
  },
  frame: {
    maxWidth: 396,
    width: '100%',
    margin: '0 auto',

    '& header': {
      backgroundColor: '#2d3f52',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '4rem',
    },
  },
  content: {
    padding: '2rem 2rem 0',
    '&:h1': {
      marginBottom: '1rem',
    },
  },
  footer: {
    margin: '0 auto',
    padding: '0 2rem 1.5rem',
    textAlign: 'center',
    lineHeight: 19,
    fontSize: 12,
    color: '#bcb5b9',
    '& div': {
      marginTop: 12,
      '&:first-child': {
        display: 'flex',
        justifyContent: 'space-between',
      },
    },
    '& a': {
      color: '#1976d2',
    },
  },
})

class ProfileVerified extends Component {
  componentDidMount() {
    const { loggedIn, logout } = this.props
    if (loggedIn) {
      logout()
    }
  }

  render() {
    const { classes } = this.props

    return (
      <Observer>
        {() => (
          <div className={classes.root}>
            <Paper className={classes.frame} elevation={10}>
              <header>
                <Logo dark />
              </header>

              <div className={classes.content}>
                <h2>Congratulations! You&apos;re Verified!</h2>
                <br />
                <h3>
                  Your email has been confirmed and your account is now verified. To continue click
                  the link below
                </h3>

                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  className="mt20"
                  fullWidth
                  component={Link}
                  to="/auth/login"
                >
                  Continue
                </Button>
              </div>

              <footer className={classes.footer} />
            </Paper>
          </div>
        )}
      </Observer>
    )
  }
}

ProfileVerified.propTypes = {
  classes: PropTypes.object.isRequired,
  loggedIn: PropTypes.bool,
}

const mapStateToProps = (stores) => ({
  viewStore: stores.viewStore,
  userStore: stores.userStore,
  loggedIn: stores.authStore.loggedIn,
  logout: stores.authStore.logout,
})

export default compose(withStyles(styles), inject(mapStateToProps))(ProfileVerified)

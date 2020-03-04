import React, { useEffect, useState, useRef } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject } from 'mobx-react'
import { Redirect } from 'react-router-dom'
import EmptyState from 'components/EmptyState'
import { getQueryParam } from 'core/helpers/common'
import { Button } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import ServerErrorImage from 'components/SvgIcons/EmptyStates/ServerError'
import CongratsImage from 'components/SvgIcons/EmptyStates/Congrats'

const useStyles = makeStyles(() => ({
  container: {
    textAlign: 'center',
    margin: '7vh auto',
    maxWidth: 400,
  },
}))

const Tokens = ({ loggedIn, viewStore, tokenStore }) => {
  const classes = useStyles()
  const [error, setError] = useState(null)
  const [hasSuccess, setHasSuccess] = useState(false)
  const [redirectUrl, setRedirectUrl] = useState(null)
  // following are used to count down a button action
  const [seconds, setSeconds] = useState(8)
  const [redirectUrlAfterTimer, setRedirectUrlAfterTimer] = useState(null)
  const ctaText = useRef('Go to login')
  const ctaTo = useRef('/auth/login')

  const successMessage = () => {
    const subject = getQueryParam('subject')
    switch (subject) {
      case 'email-verify':
        return {
          header: 'Email verified',
          description: 'We\'ve successfully verified your new email and you can login to your account now.',
        }
      case 'accept-invite':
        return {
          header: 'Invite Accepted',
          description: 'Congratulations for joining a new team! You can access it by clicking the link below',
        }
      default:
        return {
          header: 'Success!',
          description: 'We\'ve verified this magic link and you can continue to your account now.',
        }
    }
  }

  const errorMessage = (error) => {
    switch (error) {
      case 'invalid-request':
        return {
          header: 'Invalid request',
          description: 'We can\'t interpret this request. If you were given this link, please request a new one.',
        }
      case 'verify-email-already-verified':
        return {
          header: 'Your email is already verified',
          description: 'You probably verified this email before. You should be able to log in using this new email',
        }
      case 'accept-invite-already-active':
        return {
          header: 'Your new membership is already active',
          description: 'You probably accepted this invite before. You should be able to access the new team after login',
        }
      case 'accept-invite-membership-not-found':
        return {
          header: 'Unable to process this invite',
          description: 'It\'s possible that the membership invite was cancelled by an administrator. We recommend that you request a new invite',
        }
      default:
        return {
          header: 'That\'s not good',
          description: 'We got an error in verifying this magic link. It\'s possible that it has expired. Please request a new link.',
        }
    }
  }

  const tokenAction = () => {
    const subject = getQueryParam('subject')
    switch (subject) {
      case 'email-verify':
        return 'verifyEmail'
      case 'approve-location':
        return 'approveLocation'
      case 'accept-invite':
        return 'acceptInvite'
      default:
        return 'verify'
    }
  }

  useEffect(() => {
    const subject = getQueryParam('subject')
    const token = getQueryParam('token')
    if (loggedIn) {
      ctaText.current = 'Go to homepage'
      ctaTo.current = '/'
    }
    if (!token || !subject) {
      setError('invalid-request')
      return
    }
    tokenStore[tokenAction()]({ token, subject })
      .then(() => setHasSuccess(true))
      .then(() => {
        if (
          subject === 'approve-location' &&
          loggedIn
        ) {
          setRedirectUrl('/')
        } else if (subject === 'reset-password') {
          setRedirectUrl(`/auth/reset?token=${token}`)
        } else if (subject === 'auth') {
          this.$store
            .dispatch('auth/loginWithTokens', { token, subject })
            .then(response => {
              if (response === '2fa') {
                // TODO fix to proper location
                setRedirectUrl('/auth/2fa')
              } else {
                // TODO fix to proper location
                setRedirectUrl('/')
              }
            })
        } else if (subject === 'email-verify') {
          setRedirectUrlAfterTimer(ctaTo.current)
        } else if (subject === 'accept-invite') {
          setRedirectUrlAfterTimer(ctaTo.current)
        }
      })
      .catch(error => {
        const message = error.response ? error.response.data.error : error.message
        setError(message)
        throw new Error(message)
      })
  }, [loggedIn, tokenStore])

  // Perform a count down before a forced redirect
  useEffect(() => {
    let interval = null
    if (redirectUrlAfterTimer) {
      interval = setInterval(() => {
        if (seconds <= 0) {
          clearInterval(interval)
          setRedirectUrl(redirectUrlAfterTimer)
          return
        }
        setSeconds(seconds => seconds - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [redirectUrlAfterTimer, seconds])

  if (redirectUrl) {
    return <Redirect to={redirectUrl} />
  }
  return (
    <main
      className={classes.container}
    >
      {error && (
        <EmptyState
          header={errorMessage(error).header}
          description={errorMessage(error).description}
          primaryAction={
            <Button variant="outlined" color="primary" href="/auth/login">
              Go to login
            </Button>
          }
          image={<ServerErrorImage />}
          imageWidth={170}
          imageHeight={89}
        />
      )}
      {!error && hasSuccess && (
        <EmptyState
          header={successMessage().header}
          description={successMessage().description}
          primaryAction={
            <Button variant="outlined" color="primary" href={ctaTo.current}>
              {ctaText.current} {redirectUrlAfterTimer ? `(${seconds})` : null}
            </Button>
          }
          animate
          image={<CongratsImage />}
          imageWidth={167}
          imageHeight={91}
        />
      )}
      {!error && !hasSuccess && (
        <EmptyState
          isLoading
          header="Just a moment"
          description="We're verifying this magic link and you should be on your way in just another moment."
        />
      )}
    </main>
  )
}

Tokens.propTypes = {
  loggedIn: PropTypes.bool,
  viewStore: PropTypes.object.isRequired,
  tokenStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  loggedIn: stores.authStore.loggedIn,
  viewStore: stores.viewStore,
  tokenStore: stores.tokenStore,
})

export default compose(
  inject(mapStateToProps)
)(Tokens)

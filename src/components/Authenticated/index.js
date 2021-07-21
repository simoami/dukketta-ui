import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import RouteWithLayout from 'components/RouteWithLayout'
import { inject, Observer } from 'mobx-react'
import { getSubdomain } from 'core/helpers/common'

const Authenticated = ({
  loggedIn,
  loggingIn,
  busy,
  ...rest
}) => {
  useEffect(() => {
    const subdomain = getSubdomain()

    if (!loggedIn) {
      let redirectUrl = `${__CONFIG__.publicUrl.replace(
        '{subdomain}',
        'app',
      )}/auth/login`
      if (subdomain !== 'app') {
        const nextUrl = window.location.href
        redirectUrl = `${redirectUrl}?next=${nextUrl}`
      }
      window.location.replace(redirectUrl)
    }
  }, [loggedIn])

  // TODO return loading mask
  if (loggingIn || busy) return null

  return (
    <Observer>
      {() => (<RouteWithLayout {...rest} />)}
    </Observer>
  )
}

Authenticated.propTypes = {
  component: PropTypes.func,
  loggedIn: PropTypes.bool,
  loggingIn: PropTypes.bool,
  busy: PropTypes.bool,
  profile: PropTypes.object,
}

const mapStateToProps = stores => ({
  loggingIn: stores.authStore.loggingIn,
  loggedIn: stores.authStore.loggedIn,
  busy: stores.organizationStore.busy,
  profile: stores.userStore.profile,
})

export default inject(mapStateToProps)(Authenticated)

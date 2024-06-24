import React, { FC, useEffect } from 'react'
import PropTypes from 'prop-types'
import RouteWithLayout from '@/components/RouteWithLayout'
import { inject, Observer } from 'mobx-react'

interface FCProps {
  loggedIn: boolean
  loggingIn: boolean
  busy?: boolean
}
const Authenticated: FC<FCProps> = ({ loggedIn, loggingIn, busy, ...rest }) => {
  useEffect(() => {
    if (!loggedIn) {
      let redirectUrl = import.meta.env.VITE_PUBLIC_URL.replace('/{subdomain}', '/auth/login')
      const nextUrl = `${window.location.pathname}${window.location.search}`
      redirectUrl = `${redirectUrl}?next=${nextUrl}`
      window.location.replace(redirectUrl)
    }
  }, [loggedIn])

  // TODO return loading mask
  if (loggingIn || busy) return null
  return <Observer>{() => <RouteWithLayout {...rest} />}</Observer>
}

Authenticated.propTypes = {
  loggedIn: PropTypes.bool.isRequired,
  loggingIn: PropTypes.bool.isRequired,
  busy: PropTypes.bool,
}

const mapStateToProps = (stores: any) => ({
  loggingIn: stores.authStore.loggingIn,
  loggedIn: stores.authStore.loggedIn,
  busy: stores.organizationStore.busy,
})

export default inject(mapStateToProps)(Authenticated)

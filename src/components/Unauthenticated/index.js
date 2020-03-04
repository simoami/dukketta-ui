import React from 'react'
import PropTypes from 'prop-types'
import RouteWithLayout from 'components/RouteWithLayout'
import { inject, Observer } from 'mobx-react'

const Unauthenticated = ({ loggedIn, ...rest }) => {
  return (
    <Observer>
      {() => (<RouteWithLayout {...rest} />)}
    </Observer>
  )
}

Unauthenticated.propTypes = {
  component: PropTypes.func,
  loggedIn: PropTypes.bool,
}

const mapStateToProps = stores => ({
  loggedIn: stores.authStore.loggedIn,
})
export default inject(mapStateToProps)(Unauthenticated)

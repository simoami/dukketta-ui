import React, { useState, useEffect, useCallback } from 'react'
import { compose } from 'recompose'
import PropTypes from 'prop-types'
import { withRouter } from 'react-router-dom'
import { getSubdomain } from 'core/helpers/common'
import { inject, Observer } from 'mobx-react'

const AccountGate = ({
  loggedIn,
  // loggingIn,
  // loadingProfile,
  profile,
  children,
  location,
}) => {
  const path = location.pathname
  const subdomain = getSubdomain()
  const [noAccounts, setNoAccounts] = useState(false)
  const [selectAccount, setSelectAccount] = useState(false)
  const [defaultAccount, setDefaultAccount] = useState(null)
  const [invalidAccount, setInvalidAccount] = useState(false)

  const gotoPath = useCallback(path => {
    const url = path.indexOf('http') === 0 ? path : `${__CONFIG__.publicUrl.replace(
      '{subdomain}',
      'app',
    )}${path}`
    window.location.href = url
  }, [])

  useEffect(() => {
    if (profile) {
      const organizations = profile ? profile.memberships.map(m => m.organization) : []
      const currentAccount = profile && profile.currentMembership && profile.currentMembership.organization
      if (currentAccount) return
      if (organizations.length === 0) setNoAccounts(true)
      else if (organizations.length > 1 && subdomain === 'app') setSelectAccount(true)
      else if (organizations.length === 1) setDefaultAccount(organizations[0])
      else setInvalidAccount(true)
    }
  }, [profile, subdomain])

  if (!loggedIn) {
    gotoPath('/auth/login')
    return null
  }
  if (!profile) return null
  // if (loggingIn || loadingProfile) return null;
  if (noAccounts && path !== '/no-active-account') {
    gotoPath('/no-active-account')
    return null
  } else if (defaultAccount) {
    gotoPath(defaultAccount.baseUrl)
    return null
  } else if (selectAccount && subdomain === 'app' && path !== '/switch-team') {
    gotoPath('/switch-team')
    return null
  } else if (invalidAccount && path !== '/invalid-account') {
    gotoPath('/invalid-account')
    return null
  }
  return <Observer>{() => children}</Observer>
}

AccountGate.propTypes = {
  profile: PropTypes.object,
}

const mapStateToProps = stores => ({
  // loggingIn: stores.authStore.loggingIn,
  // loadingProfile: stores.userStore.busy,
  loggedIn: stores.authStore.loggedIn,
  profile: stores.userStore.profile,
})
export default compose(
  inject(mapStateToProps),
  withRouter,
)(AccountGate)

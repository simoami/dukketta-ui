import React, { useState, useEffect, useCallback } from 'react'
import compose from '@shopify/react-compose'
import PropTypes from 'prop-types'
import { useLocation } from 'react-router-dom'
import { inject, Observer } from 'mobx-react'
import { useProfile } from '@/core/api/users'

const AccountGate = ({ loggedIn, children }) => {
  const location = useLocation()
  const path = location.pathname
  const [noAccounts, setNoAccounts] = useState(false)
  const [selectAccount, setSelectAccount] = useState(false)
  const [defaultAccount, setDefaultAccount] = useState(null)
  const [invalidAccount, setInvalidAccount] = useState(false)
  const { data: profile } = useProfile()

  const gotoPath = useCallback((path) => {
    const url =
      path.indexOf('http') === 0
        ? path
        : import.meta.env.VITE_PUBLIC_URL.replace('/{subdomain}', path)
    window.location.href = url
  }, [])

  useEffect(() => {
    if (profile) {
      const organizations =
        profile?.memberships.filter((m) => m.accepted).map((m) => m.organization) || []
      const currentAccount = profile?.currentMembership?.accepted
        ? profile?.currentMembership?.organization
        : null
      if (currentAccount) return
      if (organizations.length === 0) setNoAccounts(true)
      else if (organizations.length > 1) setSelectAccount(true)
      else if (organizations.length === 1) setDefaultAccount(organizations[0])
      else setInvalidAccount(true)
    }
  }, [profile])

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
  } else if (selectAccount && path !== '/switch-team') {
    gotoPath('/switch-team')
    return null
  } else if (invalidAccount && path !== '/invalid-account') {
    gotoPath('/invalid-account')
    return null
  }
  return <Observer>{() => children}</Observer>
}

AccountGate.propTypes = {
  loggedIn: PropTypes.bool,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.object]),
}

const mapStateToProps = (stores) => ({
  // loggingIn: stores.authStore.loggingIn,
  loggedIn: stores.authStore.loggedIn,
})
export default compose(inject(mapStateToProps))(AccountGate)

import React, { useState, useEffect } from 'react'
import { compose } from 'recompose'
import PropTypes from 'prop-types'
import { Redirect, withRouter } from 'react-router-dom'
import { getSubdomain } from 'core/helpers/common'
import { inject, Observer } from 'mobx-react'

const AccountGate = ({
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

  useEffect(() => {
    if (!profile) return
    const organizations = profile ? profile.memberships.map(m => m.organization) : []
    const currentAccount =
      profile && profile.currentMembership && profile.currentMembership.organization

    if (currentAccount) return
    if (organizations.length === 0) setNoAccounts(true)
    else if (organizations.length > 1 && subdomain === 'app') setSelectAccount(true)
    else if (organizations.length === 1) setDefaultAccount(organizations[0])
    else setInvalidAccount(true)
  }, [profile, subdomain])

  // if (loggingIn || loadingProfile) return null;
  if (noAccounts && path !== '/no-active-account') { return <Redirect to="/no-active-account" /> } else if (defaultAccount) {
    window.location.href = defaultAccount.baseUrl
    return null
  } else if (selectAccount && subdomain === 'app' && path !== '/switch-team') { return <Redirect to="/switch-team" /> } else if (invalidAccount && path !== '/invalid-account') { return <Redirect to="/invalid-account" /> }
  return <Observer>{() => children}</Observer>
}

AccountGate.propTypes = {
  profile: PropTypes.object,
}

const mapStateToProps = stores => ({
  // loggingIn: stores.authStore.loggingIn,
  // loadingProfile: stores.userStore.busy,
  profile: stores.userStore.profile,
})
export default compose(
  inject(mapStateToProps),
  withRouter
)(AccountGate)

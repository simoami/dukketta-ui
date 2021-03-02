import React from 'react'
import PropTypes from 'prop-types'
import { Settings as SettingsLayout } from 'layouts'
import AccountSettingsNavigation from './accountSettingsNavigation'

const AccountSettingsLayout = ({ children, ...props }) => {
  return (
    <SettingsLayout
      {...props}
      renderNavigation={() => <AccountSettingsNavigation {...props} />}
    >
      {children}
    </SettingsLayout>
  )
}

AccountSettingsLayout.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
}

export default AccountSettingsLayout

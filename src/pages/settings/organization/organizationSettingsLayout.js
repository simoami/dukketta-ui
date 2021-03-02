import React from 'react'
import PropTypes from 'prop-types'
import { Settings as SettingsLayout } from 'layouts'
import OrganizationSettingsNavigation from './organizationSettingsNavigation'

const OrganizationSettingsLayout = ({ children, ...props }) => {
  return (
    <SettingsLayout
      {...props}
      renderNavigation={() => <OrganizationSettingsNavigation {...props} />}
    >
      {children}
    </SettingsLayout>
  )
}

OrganizationSettingsLayout.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
}

export default OrganizationSettingsLayout

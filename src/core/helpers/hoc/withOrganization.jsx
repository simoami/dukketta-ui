import React from 'react'
import PropTypes from 'prop-types'
import { useProfile } from '@/core/api/users'

const withOrganization = (BaseComponent) => {
  const WithOrganization = ({ ...props }) => {
    const { data: profile } = useProfile()
    const organization = profile?.currentMembership?.organization
    return <BaseComponent {...props} organization={organization} />
  }
  const baseComponentName = BaseComponent.displayName || BaseComponent.name

  WithOrganization.displayName = `withOrganization(${baseComponentName})`

  return WithOrganization
}

withOrganization.propTypes = {
  BaseComponent: PropTypes.any,
}

export default withOrganization

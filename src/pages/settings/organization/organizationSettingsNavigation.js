import React from 'react'
import PropTypes from 'prop-types'
import withOrganization from 'core/helpers/hoc/withOrganization'
import { useTranslation } from 'react-i18next'
import SettingsNavigation from '../components/settingsNavigation'
import navigationConfiguration from './navigationConfiguration'

const OrganizationSettingsNavigation = ({ organization }) => {
  const access = new Set(organization?.access ?? [])
  const features = new Set(organization?.features ?? [])
  const { t } = useTranslation()

  return (
    <SettingsNavigation
      navigationObjects={navigationConfiguration({ t })}
      access={access}
      features={features}
      organization={organization}
    />
  )
}

OrganizationSettingsNavigation.propTypes = {
  organization: PropTypes.object,
}

export default withOrganization(OrganizationSettingsNavigation)

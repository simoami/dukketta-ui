import React from 'react'
import PropTypes from 'prop-types'
import withOrganization from '@/core/helpers/hoc/withOrganization'
import { useTranslation } from 'react-i18next'
import compose from '@shopify/react-compose'
import { useRouteMatch } from 'react-router'
import InnerProjectNavigation from './components/projectNavigation'
import navigationConfiguration from './navigationConfiguration'

const ProjectNavigation = ({ organization, project }) => {
  const access = new Set(organization?.access ?? [])
  const features = new Set(organization?.features ?? [])
  const { t } = useTranslation()
  const match = useRouteMatch()
  return (
    <InnerProjectNavigation
      navigationObjects={navigationConfiguration({ t, project, match })}
      access={access}
      features={features}
      organization={organization}
      // project={project}
    />
  )
}

ProjectNavigation.propTypes = {
  organization: PropTypes.object,
  project: PropTypes.object,
}

export default compose(withOrganization)(ProjectNavigation)

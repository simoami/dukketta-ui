import React from 'react'
import PropTypes from 'prop-types'
import withOrganization from 'core/helpers/hoc/withOrganization'
import { withProject } from 'core/providers/project'
import { useTranslation } from 'react-i18next'
import { compose } from 'recompose'
import InnerProjectNavigation from './components/projectNavigation'
import navigationConfiguration from './navigationConfiguration'

const ProjectNavigation = ({ organization, project }) => {
  const access = new Set(organization?.access ?? [])
  const features = new Set(organization?.features ?? [])
  const { t } = useTranslation()

  return (
    <InnerProjectNavigation
      navigationObjects={navigationConfiguration({ t, project })}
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

export default compose(
  withOrganization,
  withProject
)(ProjectNavigation)

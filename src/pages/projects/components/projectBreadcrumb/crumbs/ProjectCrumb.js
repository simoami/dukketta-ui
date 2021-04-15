import React from 'react'
import PropTypes from 'prop-types'
import { useProject } from 'core/api/projects'
import Crumb from './crumb'

const ProjectCrumb = ({ params }) => {
  const { data: project } = useProject(params?.projectId)
  return (
    <Crumb>
      {project?.name || 'Project'}
    </Crumb>
  )
}

ProjectCrumb.propTypes = {
  params: PropTypes.object,
}

export default ProjectCrumb

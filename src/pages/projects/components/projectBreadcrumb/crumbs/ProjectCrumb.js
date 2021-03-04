import React from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject } from 'mobx-react'
import { withProject } from 'core/providers/project'
import Crumb from './crumb'

const ProjectCrumb = ({ project, params }) => {
  return (
    <Crumb>
      {project?.name || 'Project'}
    </Crumb>
  )
}

ProjectCrumb.propTypes = {
  project: PropTypes.object,
}

const mapStateToProps = stores => ({
  // apiKey: stores.apiKeyStore.item,
})
export default compose(inject(mapStateToProps), withProject)(ProjectCrumb)

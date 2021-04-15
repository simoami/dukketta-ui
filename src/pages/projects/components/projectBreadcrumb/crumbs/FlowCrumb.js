import React, { useMemo } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { withProject } from 'core/providers/project'
import Crumb from './crumb'

const FlowCrumb = ({ project, params }) => {
  const flows = useMemo(() => project ? project.entities.map(entity => entity.groups).flat().map(group => group.flows).flat() : [], [project])
  const flow = flows.find(flow => flow.id === params.flowId)
  return (
    <Crumb>
      {flow?.name || 'Flow'}
    </Crumb>
  )
}

FlowCrumb.propTypes = {
  project: PropTypes.object,
}

export default compose(withProject)(FlowCrumb)

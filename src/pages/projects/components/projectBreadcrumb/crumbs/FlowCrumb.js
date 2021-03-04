import React, { useMemo } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject } from 'mobx-react'
import { withProject } from 'core/providers/project'
import Crumb from './crumb'

const FlowCrumb = ({ project, params }) => {
  const flows = useMemo(() => project ? project.entities.map(entity => entity.groups).flat().map(group => group.flows).flat() : null, [project])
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

const mapStateToProps = stores => ({
  // apiKey: stores.apiKeyStore.item,
})
export default compose(inject(mapStateToProps), withProject)(FlowCrumb)

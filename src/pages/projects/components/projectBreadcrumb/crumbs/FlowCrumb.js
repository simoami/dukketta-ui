import React from 'react'
import PropTypes from 'prop-types'
import { useFlow } from 'core/api/flows'
import Crumb from './crumb'

const FlowCrumb = ({ params }) => {
  const { data: flow } = useFlow(params.flowId)
  // const flows = useMemo(() => project ? project.entities.map(entity => entity.groups).flat().map(group => group.flows).flat() : [], [project])
  // const flow = flows.find(flow => flow.id === params.flowId)
  return (
    <Crumb>
      {flow?.name || 'Flow'}
    </Crumb>
  )
}

FlowCrumb.propTypes = {
  params: PropTypes.object,
}

export default FlowCrumb

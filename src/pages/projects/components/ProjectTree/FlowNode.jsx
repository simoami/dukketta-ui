import React from 'react'
import PropTypes from 'prop-types'
import FlowLabel from '@/components/FlowLabel'
import StyledNode from './StyledNode'

const FlowNode = (props) => {
  const { flow, ...other } = props
  return (
    <StyledNode
      nodeId={`flow:${flow?.id}`}
      level={2}
      labelText={flow.name}
      labelIcon={<FlowLabel type={flow.type} noLabel />}
      {...other}
    />
  )
}

FlowNode.propTypes = {
  flow: PropTypes.object.isRequired,
}

export default FlowNode

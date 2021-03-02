import React from 'react'
import PropTypes from 'prop-types'
import { MdFolderOpen as NodeCollapseIcon, MdFolder as NodeExpandIcon } from 'react-icons/md'
import { useTreeViewContext } from './TreeViewContext'
import StyledNode from './StyledNode'

const EntityNode = props => {
  const { entity, children, ...other } = props
  const context = useTreeViewContext()
  const { isExpanded } = context
  const nodeId = `entity:${entity?.id}`
  return (
    <StyledNode nodeId={nodeId} level={0} labelText={entity.name} labelIcon={isExpanded(nodeId) ? <NodeCollapseIcon /> : <NodeExpandIcon />} {...other}>
      {children}
    </StyledNode>
  )
}

EntityNode.propTypes = {
  children: PropTypes.arrayOf([PropTypes.node]),
  entity: PropTypes.object,
}
export default EntityNode

import React from 'react'
import PropTypes from 'prop-types'
import { MdFolderOpen as NodeCollapseIcon, MdFolder as NodeExpandIcon } from 'react-icons/md'
import StyledNode from './StyledNode'
import { useTreeViewContext } from './TreeViewContext'

const GroupNode = props => {
  const { group, children, ...other } = props
  const context = useTreeViewContext()
  const { isExpanded } = context
  const nodeId = `group:${group?.id}`
  return (
    <StyledNode nodeId={nodeId} level={1} labelText={group.name} labelIcon={isExpanded(nodeId) ? <NodeCollapseIcon /> : <NodeExpandIcon />} {...other}>
      {children}
    </StyledNode>
  )
}

GroupNode.propTypes = {
  group: PropTypes.object.isRequired,
}

export default GroupNode

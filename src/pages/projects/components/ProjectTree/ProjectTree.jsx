import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import EntityNode from './EntityNode'
import GroupNode from './GroupNode'
import FlowNode from './FlowNode'
import TreeView from './TreeView'
// import NodeExpandIcon from '@material-ui/icons/ExpandMore'
// import NodeCollapseIcon from '@material-ui/icons/ChevronRight'

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    marginRight: theme.spacing(1),
  },
}))

export default function ProjectTree({ project, expandMultiple }) {
  const classes = useStyles()
  const [expanded, setExpanded] = React.useState([])
  const [selected, setSelected] = React.useState([])

  const handleToggle = (event, nodeIds) => {
    if (!expandMultiple && nodeIds.length > 0 && nodeIds[0].includes('entity')) setExpanded(nodeIds.slice(0, 1))
    else setExpanded(nodeIds)
  }

  const handleSelect = (event, nodeIds) => {
    setSelected(nodeIds)
  }

  return (
    <TreeView
      className={classes.root}
      // defaultCollapseIcon={<NodeCollapseIcon />}
      // defaultExpandIcon={<NodeExpandIcon />}
      expanded={expanded}
      selected={selected}
      onNodeToggle={handleToggle}
      onNodeSelect={handleSelect}
    >
      {(project?.entities || []).map(entity => (
        <EntityNode key={entity.id} entity={entity}>
          {(entity.groups || []).map(group => (
            <GroupNode key={group.id} group={group}>
              {(group.flows || []).map(flow => (
                <FlowNode key={flow.id} flow={flow} />
              ))}
            </GroupNode>
          ))}
        </EntityNode>
      ))}
    </TreeView>
  )
}

ProjectTree.propTypes = {
  project: PropTypes.object,
}

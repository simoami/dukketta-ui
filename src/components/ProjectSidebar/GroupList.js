import React, { useState, useCallback, useEffect } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import { Droppable } from 'react-beautiful-dnd'
import { useParams } from 'react-router-dom'
// Components
import List from '@material-ui/core/List'
import { AiOutlineStop as EmptyIcon } from 'react-icons/ai'
import Typography from '@material-ui/core/Typography'
import { useProject } from 'core/api/projects'
import { useFlow } from 'core/api/flows'
import Group from './Group'

const useStyles = makeStyles((theme) => ({
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  containerInDrag: {},
  danger: {
    color: theme.palette.error.main,
  },
  noGroups: {
    marginLeft: theme.spacing(7),
    padding: theme.spacing(1, 0),
    color: theme.palette.text.secondary,
    display: 'flex',
    alignItems: 'center',
    '& svg': {
      marginRight: theme.spacing(0.5),
      width: 16,
      height: 16,
    },
  },
}))

const GroupList = ({
  entity,
}) => {
  const classes = useStyles()
  const [collapsedGroups, setCollapsedGroups] = useState({})
  const { flowId } = useParams()
  const groups = entity?.groups || []
  const { data: flow } = useFlow(flowId)
  const { data: project } = useProject(entity.projectId)

  useEffect(() => {
    flow && setCollapsedGroups({ [flow.groupId]: true })
  }, [flow])

  const onToggleGroup = useCallback(
    (id) => (event) => {
      event.preventDefault()
      const newState = Object.assign({}, collapsedGroups)
      newState[id] = !newState[id]
      setCollapsedGroups(newState)
    },
    [collapsedGroups]
  )

  const isCollapsed = useCallback((id) => !!collapsedGroups[id], [collapsedGroups])

  return (
    <Droppable droppableId={entity.id} type="FLOWGROUP">
      {(provided, snapshot) => (
        <div ref={provided.innerRef}>
          <List
            disablePadding
            className={snapshot.isDraggingOver ? classes.containerInDrag : ''}
          >
            {groups.map((group, index) => (
              <Group
                key={`group-${index}`}
                index={index}
                group={group}
                projectId={project.id}
                collapsed={!isCollapsed(group.id)}
                // projectId={projectId}
                // entityId={entityId}
                onToggleGroup={onToggleGroup(group.id)}
              />
            ))}
            {groups.length === 0 && (
              <Typography variant="body2" align="center" className={classes.noGroups}>
                <EmptyIcon /> Nothing here yet
              </Typography>
            )}
          </List>
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  )
}

export default GroupList

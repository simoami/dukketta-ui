import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/styles'
import { DragDropContext, Droppable } from 'react-beautiful-dnd'
// Components
import List from '@material-ui/core/List'
import Fade from '@material-ui/core/Fade'
import Divider from '@material-ui/core/Divider'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import AddIcon from '@material-ui/icons/Add'
import EditIcon from '@material-ui/icons/BorderColor'
import DeleteIcon from '@material-ui/icons/Delete'
import FileCopyIcon from '@material-ui/icons/FileCopy'
import Typography from '@material-ui/core/Typography'
import DrawerRow from 'components/Drawer/DrawerRow'
import Group from './Group'

const useStyles = makeStyles(theme => ({
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  containerInDrag: {},
  danger: {
    color: theme.palette.error.main,
  },
}))

const GroupList = ({
  flow,
  groups,
  viewStore,
  groupStore,
  projectId,
  entityId,
  busy,
}) => {
  const classes = useStyles()

  const [collapsedGroups, setCollapsedGroups] = useState(() =>
    flow ? { [flow.groupId]: true } : {}
  )

  const onToggleGroup = id => event => {
    event.preventDefault()
    const newState = Object.assign({}, collapsedGroups)
    newState[id] = !newState[id]
    setCollapsedGroups(newState)
  }

  const onShowCreateFlowDialog = () => {
    viewStore.toggleCreateFlowDialog()
  }

  const isCollapsed = id => !!collapsedGroups[id]

  const onDragEnd = result => {
    // dropped outside the list
    if (!result.destination) {
      return
    }
    const {
      source: { index: oldIndex, droppableId: fromGroupId },
      destination: { index: newIndex, droppableId: toGroupId },
    } = result

    if (oldIndex !== newIndex || fromGroupId !== toGroupId) {
      if (result.type === 'FLOWGROUP') {
        groupStore.rearrange(oldIndex, newIndex)
      } else if (result.type === 'FLOW') {
        groupStore.rearrangeFlow(oldIndex, newIndex, fromGroupId, toGroupId)
      }
    }
  }

  return (
    <Observer>
      {() => (
        <>
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="droppable-group-list" type="FLOWGROUP">
              {(provided, snapshot) => (
                <div ref={provided.innerRef}>
                  <List
                    disablePadding
                    className={
                      snapshot.isDraggingOver ? classes.containerInDrag : ''
                    }
                  >
                    {groups.map((group, index) => (
                      <Group
                        key={`group-${index}`}
                        index={index}
                        group={group}
                        collapsed={!isCollapsed(group.id)}
                        projectId={projectId}
                        entityId={entityId}
                        onToggleGroup={onToggleGroup(group.id)}
                      />
                    ))}
                    {groups.length === 0 && !busy && (
                      <DrawerRow
                        size="small"
                        secondary={
                          <Typography variant="caption" align="center">
                            No flows added yet
                          </Typography>
                        }
                        button
                      />
                    )}
                  </List>
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>

          <Menu
            MenuListProps={{ disablePadding: true, dense: true }}
            getContentAnchorEl={null}
            anchorOrigin={{ horizontal: 'right', vertical: -4 }}
            TransitionComponent={Fade}
            anchorEl={viewStore.groupContextMenuEl}
            open={viewStore.isGroupContextMenuShown}
            onClose={viewStore.toggleGroupContextMenu}
          >
            <MenuItem onClick={onShowCreateFlowDialog}>
              <AddIcon className={classes.leftIcon} />
              Add Flow
            </MenuItem>
            <Divider role="separator" aria-hidden="true" />
            <MenuItem onClick={viewStore.toggleRenameGroupDialog}>
              <EditIcon className={classes.leftIcon} />
              Rename
            </MenuItem>
            <Divider role="separator" aria-hidden="true" />
            <MenuItem className={classes.danger} onClick={viewStore.toggleDeleteGroupPrompt}>
              <DeleteIcon className={classes.leftIcon} />
              Delete
            </MenuItem>
          </Menu>

          <Menu
            MenuListProps={{ disablePadding: true, dense: true }}
            getContentAnchorEl={null}
            anchorOrigin={{ horizontal: 'right', vertical: -4 }}
            TransitionComponent={Fade}
            anchorEl={viewStore.flowContextMenuEl}
            open={viewStore.isFlowContextMenuShown}
            onClose={viewStore.toggleFlowContextMenu}
          >
            <MenuItem onClick={viewStore.toggleRenameFlowDialog}>
              <EditIcon className={classes.leftIcon} />
              Rename
            </MenuItem>
            <MenuItem onClick={viewStore.toggleDuplicateFlowDialog}>
              <FileCopyIcon className={classes.leftIcon} />
              Duplicate
            </MenuItem>
            <Divider role="separator" aria-hidden="true" />
            <MenuItem className={classes.danger} onClick={viewStore.toggleDeleteFlowPrompt}>
              <DeleteIcon className={classes.leftIcon} />
              Delete
            </MenuItem>
          </Menu>
        </>
      )}
    </Observer>
  )
}

GroupList.propTypes = {
  groups: PropTypes.arrayOf(PropTypes.object),
  busy: PropTypes.bool,
  projectId: PropTypes.string,
  entityId: PropTypes.string,
  viewStore: PropTypes.object.isRequired,
  groupStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  groupStore: stores.groupStore,
  busy: stores.groupStore.busy,
  groups: stores.groupStore.items,
  flow: stores.flowStore.item,
})

export default compose(inject(mapStateToProps))(GroupList)

import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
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
import { openConfirmDialog } from 'components/ConfirmationDialog'
import SidebarRow from 'layouts/components/Sidebar/components/SidebarRow'
import { openRenameDialog } from 'components/Dialogs/RenameDialog'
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
  selectedItem,
  viewStore,
  groupStore,
  projectId,
  entityId,
  busy,
  updateFlow,
  deleteFlow,
  updateFlowGroup,
  deleteFlowGroup,
}) => {
  const classes = useStyles()

  const [collapsedGroups, setCollapsedGroups] = useState(() =>
    flow ? { [flow.groupId]: true } : {}
  )

  const onToggleGroup = useCallback(id => event => {
    event.preventDefault()
    const newState = Object.assign({}, collapsedGroups)
    newState[id] = !newState[id]
    setCollapsedGroups(newState)
  }, [collapsedGroups])

  const onShowCreateFlowDialog = useCallback(() => {
    viewStore.toggleCreateFlowDialog()
  }, [viewStore])

  const handleRenameGroup = useCallback(() => {
    viewStore.toggleGroupContextMenu()
    openRenameDialog({
      title: `Rename '${viewStore.selectedName}'?`,
      value: viewStore.selectedName,
      onConfirm: async (name) => {
        const item = {
          id: selectedItem.id,
          name,
        }
        await updateFlowGroup(item)
      },
    })
  }, [selectedItem, updateFlowGroup, viewStore])

  const handleRenameFlow = useCallback(() => {
    viewStore.toggleFlowContextMenu()
    openRenameDialog({
      title: `Rename '${viewStore.selectedName}'?`,
      value: viewStore.selectedName,
      onConfirm: async (name) => {
        await updateFlow(selectedItem.id, { name })
      },
    })
  }, [selectedItem, updateFlow, viewStore])

  const isCollapsed = useCallback(id => !!collapsedGroups[id], [collapsedGroups])

  const onDragEnd = useCallback(result => {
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
  }, [groupStore])

  const handleDeleteFlow = useCallback(() => {
    viewStore.toggleFlowContextMenu()
    openConfirmDialog({
      title: `Delete '${viewStore.selectedName}'?`,
      message: 'Are you sure you want to delete this item?',
      destructive: true,
      onConfirm: () => deleteFlow(selectedItem),
    })
  }, [deleteFlow, selectedItem, viewStore])

  const handleDeleteGroup = useCallback(() => {
    viewStore.toggleGroupContextMenu()
    openConfirmDialog({
      title: `Delete '${viewStore.selectedName}'?`,
      message: 'Are you sure you want to delete this item?',
      destructive: true,
      onConfirm: () => deleteFlowGroup(selectedItem),
    })
  }, [deleteFlowGroup, selectedItem, viewStore])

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
                      <SidebarRow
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
            <MenuItem onClick={handleRenameGroup}>
              <EditIcon className={classes.leftIcon} />
              Rename
            </MenuItem>
            <Divider role="separator" aria-hidden="true" />
            <MenuItem className={classes.danger} onClick={handleDeleteGroup}>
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
            <MenuItem onClick={handleRenameFlow}>
              <EditIcon className={classes.leftIcon} />
              Rename
            </MenuItem>
            <MenuItem onClick={viewStore.toggleDuplicateFlowDialog}>
              <FileCopyIcon className={classes.leftIcon} />
              Duplicate
            </MenuItem>
            <Divider role="separator" aria-hidden="true" />
            <MenuItem className={classes.danger} onClick={handleDeleteFlow}>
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
  selectedItem: PropTypes.object,
  busy: PropTypes.bool,
  flow: PropTypes.object,
  groups: PropTypes.arrayOf(PropTypes.object),
  projectId: PropTypes.string,
  entityId: PropTypes.string,
  updateFlow: PropTypes.func.isRequired,
  deleteFlow: PropTypes.func.isRequired,
  updateFlowGroup: PropTypes.func.isRequired,
  deleteFlowGroup: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
  groupStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  selectedItem: stores.viewStore.selected,
  busy: stores.groupStore.busy,
  groups: stores.groupStore.items,
  flow: stores.flowStore.item,
  updateFlow: stores.flowStore.updateById,
  deleteFlow: stores.flowStore.destroy,
  updateFlowGroup: stores.groupStore.updateById,
  deleteFlowGroup: stores.groupStore.destroy,
  viewStore: stores.viewStore,
  groupStore: stores.groupStore,
})

export default compose(inject(mapStateToProps))(GroupList)

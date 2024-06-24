import React, { useState, useCallback, useEffect } from 'react'
import compose from '@shopify/react-compose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import { Droppable } from 'react-beautiful-dnd'
import { Redirect, useParams, useRouteMatch } from 'react-router-dom'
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
import { AiOutlineStop as EmptyIcon } from 'react-icons/ai'
import Typography from '@material-ui/core/Typography'
import { openConfirmDialog } from '@/components/ConfirmationDialog'
import { openRenameDialog } from '@/components/Dialogs/RenameDialog'
import { open as openDuplicateFlowDialog } from '@/components/Dialogs/DuplicateFlowDialog'
import { open as openCreateFlowModal } from '@/pages/flows/components/FlowModal/FlowModal'
import { useProject } from '@/core/api/projects'
import { useDeleteGroup, useUpdateGroup } from '@/core/api/groups'
import { useDeleteFlow, useFlow, useUpdateFlow } from '@/core/api/flows'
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

const GroupList = ({ selectedItem, entity, viewStore }) => {
  const classes = useStyles()
  const [collapsedGroups, setCollapsedGroups] = useState({})
  const [redirectToProject, setRedirectToProject] = useState(false)
  const { flowId } = useParams()
  const groups = entity?.groups || []
  const { data: flow } = useFlow(flowId)
  const { data: project } = useProject(entity.projectId)
  const { mutate: updateGroup, isLoading: isUpdatingGroup } = useUpdateGroup()
  const { mutate: deleteGroup, isLoading: isDeletingGroup } = useDeleteGroup()
  const { mutate: updateFlow, isLoading: isUpdatingFlow } = useUpdateFlow()
  const { mutate: deleteFlow, isLoading: isDeletingFlow } = useDeleteFlow()
  const busy = isUpdatingGroup || isDeletingGroup || isUpdatingFlow || isDeletingFlow
  const match = useRouteMatch()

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
    [collapsedGroups],
  )

  const handleShowCreateFlowDialog = useCallback(() => {
    viewStore.toggleGroupContextMenu()
    openCreateFlowModal({
      projectId: project?.id,
      groupId: selectedItem?.id,
      onConfirm: async () => {
        // TODO refresh project directly in react query
        // await getProject(project.id)
      },
    })
  }, [project, selectedItem, viewStore])

  const handleRenameGroup = useCallback(() => {
    viewStore.toggleGroupContextMenu()
    openRenameDialog({
      title: `Rename '${viewStore.selectedName}'?`,
      value: viewStore.selectedName,
      onConfirm: async (name) => {
        const group = {
          id: selectedItem.id,
          name,
        }
        await updateGroup({ group, projectId: project?.id })
        // TODO refresh project directly in react query
        // await getProject(project.id)
      },
    })
  }, [selectedItem, project, updateGroup, viewStore])

  const handleRenameFlow = useCallback(() => {
    viewStore.toggleFlowContextMenu()
    openRenameDialog({
      title: `Rename '${viewStore.selectedName}'?`,
      value: viewStore.selectedName,
      onConfirm: async (name) => {
        const flow = {
          id: selectedItem.id,
          name,
        }
        await updateFlow({ flow, projectId: project?.id })
      },
    })
  }, [selectedItem, project, updateFlow, viewStore])

  const handleDuplicateFlow = useCallback(() => {
    viewStore.toggleFlowContextMenu()
    openDuplicateFlowDialog({
      flow: selectedItem,
      projectId: project.id,
      onConfirm: async (name) => {
        // const flow = {
        //   id: selectedItem.id,
        //   name,
        // }
        // await updateFlow({ flow, projectId: project?.id })
      },
    })
  }, [selectedItem, project, viewStore])

  const isCollapsed = useCallback((id) => !!collapsedGroups[id], [collapsedGroups])

  const handleDeleteFlow = useCallback(() => {
    viewStore.toggleFlowContextMenu()
    openConfirmDialog({
      title: `Delete '${viewStore.selectedName}'?`,
      message: 'Are you sure you want to delete this item?',
      destructive: true,
      onConfirm: async () => {
        await deleteFlow({
          flow: selectedItem,
          projectId: project.id,
        })
        if (flowId === selectedItem.id) setRedirectToProject(true)
      },
    })
  }, [flowId, project, selectedItem, deleteFlow, viewStore])

  const handleDeleteGroup = useCallback(() => {
    viewStore.toggleGroupContextMenu()
    openConfirmDialog({
      title: `Delete '${viewStore.selectedName}'?`,
      message: 'Are you sure you want to delete this item?',
      destructive: true,
      onConfirm: async () => {
        await deleteGroup({
          group: selectedItem,
          projectId: project?.id,
        })
      },
    })
  }, [project, selectedItem, deleteGroup, viewStore])

  if (redirectToProject) return <Redirect to={`/${match.params.tenantId}/projects/${project.id}`} />

  return (
    <Observer>
      {() => (
        <>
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
                  {groups.length === 0 && !busy && (
                    <Typography variant="body2" align="center" className={classes.noGroups}>
                      <EmptyIcon /> Nothing here yet
                    </Typography>
                  )}
                </List>
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          <Menu
            MenuListProps={{ disablePadding: true, dense: true }}
            getContentAnchorEl={null}
            anchorOrigin={{ horizontal: 'right', vertical: -4 }}
            TransitionComponent={Fade}
            anchorEl={viewStore.groupContextMenuEl}
            open={viewStore.isGroupContextMenuShown}
            onClose={viewStore.toggleGroupContextMenu}
          >
            <MenuItem onClick={handleShowCreateFlowDialog}>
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
            <MenuItem onClick={handleDuplicateFlow}>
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

const mapStateToProps = (stores) => ({
  selectedItem: stores.viewStore.selected,
  viewStore: stores.viewStore,
})

export default compose(inject(mapStateToProps))(GroupList)

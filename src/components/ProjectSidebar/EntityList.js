import React, { Fragment, useCallback, useState } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { NavLink, Redirect, useParams } from 'react-router-dom'
import { withStyles } from '@material-ui/core/styles'
import { Chip, Collapse, fade } from '@material-ui/core'
import List from '@material-ui/core/List'
import Typography from '@material-ui/core/Typography'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import Fade from '@material-ui/core/Fade'
import Divider from '@material-ui/core/Divider'
import AddIcon from '@material-ui/icons/Add'
import EditIcon from '@material-ui/icons/BorderColor'
import DeleteIcon from '@material-ui/icons/Delete'
import FileCopyIcon from '@material-ui/icons/FileCopy'
import MoreVertIcon from '@material-ui/icons/MoreVert'
import BusinessIcon from '@material-ui/icons/Business'
import CreateNewFolderIcon from '@material-ui/icons/CreateNewFolder'
import { openConfirmDialog } from 'components/ConfirmationDialog'
import { openRenameDialog } from 'components/Dialogs/RenameDialog'
import { compose } from 'recompose'
import SidebarRow from 'layouts/components/Sidebar/components/SidebarRow'
import SidebarSection from 'layouts/components/Sidebar/components/SidebarSection'
import EmptyInboxImage from 'components/SvgIcons/EmptyStates/EmptyInbox'
import EmptyState from 'components/EmptyState'
import { DragDropContext } from 'react-beautiful-dnd'
import { open as openCreateGroupDialog } from 'components/Dialogs/CreateFlowGroupDialog'
import { open as openCreateEntityModal } from 'pages/projects/EntityModal'
import { open as openCreateFlowModal } from 'pages/flows/components/FlowModal/FlowModal'
import { open as openDuplicateFlowDialog } from 'components/Dialogs/DuplicateFlowDialog'
import { useProject } from 'core/api/projects'
import { useDeleteEntity, useUpdateEntity } from 'core/api/entities'
import { useDeleteGroup, useRearrangeGroup, useUpdateGroup } from 'core/api/groups'
import { useDeleteFlow, useRearrangeFlow, useUpdateFlow } from 'core/api/flows'
import GroupList from './GroupList'

const AdapterNavLink = React.forwardRef((props, ref) => (
  <NavLink innerRef={ref} {...props} />
))
AdapterNavLink.displayName = 'AdapterNavLink'

const ActionBar = withStyles((theme) => ({
  bar: {
    // background: '#f4f7f6',
    // marginTop: theme.spacing(0.5),
    padding: theme.spacing(0, 1),
    display: 'flex',
    justifyContent: 'center',
  },
  chip: {
    flex: 1,
    margin: theme.spacing(0.5),
    paddingLeft: 2,
    borderRadius: theme.shape.borderRadius,
    border: 'none',
    background: fade(theme.palette.common.black, 0.05),
    fontSize: '70%',
    height: 22,
    '& svg': {
      width: 14,
      height: 14,
    },
  },
}))(function ActionBar({ classes, actions }) {
  return (
    <div className={classes.bar}>
      {actions.map((action) => (
        <Chip
          key={`action-${action.id}`}
          className={classes.chip}
          size="small"
          variant="outlined"
          label={action.tooltip}
          icon={action.icon}
          onClick={action.onClick}
        />
      ))}
    </div>
  )
})

const styles = (theme) => ({
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  containerInDrag: {},
  danger: {
    color: theme.palette.error.main,
  },
  flowSection: {
    // backgroundColor: 'rgba(0,0,0,0.04)',
    // backgroundColor: 'rgb(237,245,239)',
    // borderTop: '1px solid #bdceca',
    borderBottom: `1px solid ${theme.palette.divider}`,
    // boxShadow: '0 0 6px rgb(0,0,0,0.09) inset',
    margin: theme.spacing(0, 0, 1, 0),
    paddingBottom: theme.spacing(1),
    // paddingTop: theme.spacing(0.5),
  },
  flowSectionExpanded: {
    paddingBottom: 0,
  },
  chip: {
    flex: 1,
    paddingLeft: 2,
    borderRadius: theme.shape.borderRadius,
    border: 'none',
    background: fade(theme.palette.common.black, 0.05),
    fontSize: '70%',
    height: 22,
    margin: theme.spacing(0.5, 1),
    '& svg': {
      width: 14,
      height: 14,
    },
  },
})

const EntityList = ({
  classes, projectId, showControls, selectedItem, viewStore,
}) => {
  const [redirectToProject, setRedirectToProject] = useState(false)
  const { flowId } = useParams()
  const { data: project } = useProject(projectId)
  const { mutate: updateEntity, isLoading: isUpdatingEntity } = useUpdateEntity()
  const { mutate: deleteEntity, isLoading: isDeletingEntity } = useDeleteEntity()
  const { mutate: rearrangeGroup } = useRearrangeGroup()
  const { mutate: rearrangeFlow } = useRearrangeFlow()
  const { mutate: updateGroup, isLoading: isUpdatingGroup } = useUpdateGroup()
  const { mutate: deleteGroup, isLoading: isDeletingGroup } = useDeleteGroup()
  const { mutate: updateFlow, isLoading: isUpdatingFlow } = useUpdateFlow()
  const { mutate: deleteFlow, isLoading: isDeletingFlow } = useDeleteFlow()

  const busy = isUpdatingEntity || isDeletingEntity || isUpdatingGroup || isDeletingGroup || isUpdatingFlow || isDeletingFlow

  const entities = project?.entities || []
  const hasEntities = entities.length > 0
  const [entitiesCollapsed, setEntitiesCollapsed] = useState(new Set())

  const handleToggleEntity = useCallback(
    entity => () => {
      if (entitiesCollapsed.has(entity.id)) entitiesCollapsed.delete(entity.id)
      else entitiesCollapsed.add(entity.id)
      setEntitiesCollapsed(new Set(entitiesCollapsed))
    },
    [entitiesCollapsed],
  )
  const handleAddEntity = useCallback(project => () => {
    openCreateEntityModal({
      projectId: project?.id,
      entity: selectedItem,
    })
  }, [selectedItem])

  const handleRenameEntity = useCallback(() => {
    viewStore.toggleEntityContextMenu()
    openRenameDialog({
      title: `Rename '${viewStore.selectedName}'?`,
      value: viewStore.selectedName,
      onConfirm: async (name) => {
        const data = {
          id: selectedItem.id,
          name,
          projectId: selectedItem.projectId,
        }
        await updateEntity(data)
      },
    })
  }, [selectedItem, updateEntity, viewStore])

  const handleShowEntityMenu = useCallback(entity => event => {
    viewStore.setSelected(entity)
    viewStore.toggleEntityContextMenu(event.currentTarget)
  }, [viewStore])

  const handleDeleteEntity = useCallback(() => {
    viewStore.toggleEntityContextMenu()
    openConfirmDialog({
      title: `Delete '${viewStore.selectedName}'?`,
      message: 'Are you sure you want to delete this item?',
      destructive: true,
      onConfirm: async () => {
        await deleteEntity(selectedItem)
      },
    })
  }, [deleteEntity, selectedItem, viewStore])

  const handleAddFlow = useCallback(entity => () => {
    openCreateFlowModal({
      projectId: project?.id,
    })
  }, [project])

  const handleAddGroup = useCallback(
    entity => () => {
      openCreateGroupDialog({
        projectId: entity.projectId,
        entityId: entity.id,
      })
    },
    []
  )

  const handleShowCreateFlowDialog = useCallback(() => {
    viewStore.toggleGroupContextMenu()
    openCreateFlowModal({
      projectId: project?.id,
      groupId: selectedItem?.id,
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
    })
  }, [selectedItem, project, viewStore])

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

  const handleDragEnd = useCallback(
    (result) => {
      // dropped outside the list
      if (!result.destination) {
        return
      }
      const {
        source: { index: oldIndex, droppableId: oldParentId },
        destination: { index: newIndex, droppableId: newParentId },
        draggableId,
      } = result

      if (oldIndex !== newIndex || oldParentId !== newParentId) {
        if (result.type === 'FLOWGROUP') {
          rearrangeGroup({
            groupId: draggableId,
            entityId: newParentId,
            projectId: project?.id,
            position: newIndex,
          })
        } else if (result.type === 'FLOW') {
          rearrangeFlow({
            flowId: draggableId,
            oldIndex,
            newIndex,
            fromGroupId: oldParentId,
            toGroupId: newParentId,
          })
        }
      }
    },
    [project, rearrangeGroup, rearrangeFlow]
  )

  const entityActions = project => ([
    {
      id: 'add-entity',
      tooltip: 'Add Entity',
      icon: <BusinessIcon />,
      onClick: handleAddEntity(project),
    },
  ])
  const groupActions = entity => ([
    {
      id: 'add-group',
      tooltip: 'Add Group',
      icon: <CreateNewFolderIcon />,
      onClick: handleAddGroup(entity),
    },
  ])
  const flowActions = (entity) => ([
    { id: 'add=flow', tooltip: 'Add Flow', icon: <AddIcon />, onClick: handleAddFlow(entity) },
  ])

  const emptyStateProps = {
    description:
  <Typography variant="caption">This project is empty.</Typography>,
    size: 'narrow',
    image: <EmptyInboxImage />,
    imageWidth: 80,
    imageHeight: 80,
    isLoading: busy,
    // primaryAction: <Chip className={classes.chip} icon={<AddIcon />} size="small" variant="outlined" label="Add New Entity" onClick={handleAddEntity(project)} />,
  }

  if (redirectToProject) return <Redirect to={`/projects/${project.id}`} />

  return (
    <Observer>
      {() => (
        <>
          <DragDropContext onDragEnd={handleDragEnd}>
            {hasEntities ? (
              <List disablePadding>
                {entities.map((entity, index) => (
                  <Fragment key={`entity-${index}`}>
                    <SidebarRow
                      // size="small"
                      primary={entity.name}
                      icon={BusinessIcon}
                      button
                      onClick={handleToggleEntity(entity)}
                      action={{
                        icon: MoreVertIcon,
                        className: 'show-on-hover',
                        tooltip: 'Options',
                        onClick: handleShowEntityMenu(entity),
                      }}
                    />
                    <Collapse in={!entitiesCollapsed.has(entity.id)} timeout="auto" unmountOnExit>
                      <SidebarSection
                        title=" "
                        showActionsOnHover
                        disableGutters
                        className={classes.flowSection}
                      >
                        <GroupList pressDelay={200} entity={entity} />
                        <Collapse in={showControls} timeout="auto" unmountOnExit>
                          <ActionBar
                            actions={
                              entity?.groups?.length
                                ? [...groupActions(entity), ...flowActions(entity)]
                                : groupActions(entity)
                            }
                          />
                        </Collapse>
                      </SidebarSection>
                    </Collapse>
                  </Fragment>
                ))}
              </List>
            ) : !busy ? (
              <EmptyState {...emptyStateProps} />
            ) : null}
          </DragDropContext>
          <Collapse in={showControls} timeout="auto" unmountOnExit>
            <ActionBar actions={entityActions(project)} />
          </Collapse>
          <Menu
            MenuListProps={{ disablePadding: true, dense: true }}
            getContentAnchorEl={null}
            anchorOrigin={{ horizontal: 'right', vertical: -4 }}
            TransitionComponent={Fade}
            anchorEl={viewStore.entityContextMenuEl}
            open={viewStore.isEntityContextMenuShown}
            onClose={viewStore.toggleEntityContextMenu}
          >
            <MenuItem onClick={handleRenameEntity}>
              <EditIcon className={classes.leftIcon} />
              Rename
            </MenuItem>
            <Divider role="separator" aria-hidden="true" />
            <MenuItem className={classes.danger} onClick={handleDeleteEntity}>
              <DeleteIcon className={classes.leftIcon} />
              Delete
            </MenuItem>
          </Menu>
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

EntityList.propTypes = {
  classes: PropTypes.object.isRequired,
  projectId: PropTypes.string,
  showControls: PropTypes.bool,
  viewStore: PropTypes.object,
  selectedItem: PropTypes.object,
}

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  selectedItem: stores.viewStore.selected,
})

export default compose(
  withStyles(styles),
  inject(mapStateToProps),
)(EntityList)

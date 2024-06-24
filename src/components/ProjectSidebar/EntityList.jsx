import React, { useCallback, useState } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { inject, Observer } from 'mobx-react'
import { NavLink } from 'react-router-dom'
import { withStyles } from '@material-ui/core/styles'
import { Chip, Collapse, fade } from '@material-ui/core'
import List from '@material-ui/core/List'
import Typography from '@material-ui/core/Typography'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import Fade from '@material-ui/core/Fade'
import EditIcon from '@material-ui/icons/BorderColor'
import Divider from '@material-ui/core/Divider'
import MoreVertIcon from '@material-ui/icons/MoreVert'
import DeleteIcon from '@material-ui/icons/Delete'
import BusinessIcon from '@material-ui/icons/Business'
import CreateNewFolderIcon from '@material-ui/icons/CreateNewFolder'
import AddIcon from '@material-ui/icons/Add'
import { openConfirmDialog } from '@/components/ConfirmationDialog'
import { openRenameDialog } from '@/components/Dialogs/RenameDialog'
import compose from '@shopify/react-compose'
import SidebarRow from '@/layouts/components/Sidebar/components/SidebarRow'
import SidebarSection from '@/layouts/components/Sidebar/components/SidebarSection'
import EmptyInboxImage from '@/components/SvgIcons/EmptyStates/EmptyInbox'
import EmptyState from '@/components/EmptyState'
import { open as openCreateGroupDialog } from '@/components/Dialogs/CreateFlowGroupDialog'
import { open as openCreateEntityModal } from '@/pages/projects/EntityModal'
import { open as openCreateFlowModal } from '@/pages/flows/components/FlowModal/FlowModal'
import { useProject } from '@/core/api/projects'
import { useDeleteEntity, useUpdateEntity, useRearrangeEntity } from '@/core/api/entities'
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd'
import { useRearrangeGroup } from '@/core/api/groups'
import { useRearrangeFlow } from '@/core/api/flows'
import GroupList from './GroupList'

const AdapterNavLink = React.forwardRef((props, ref) => <NavLink innerRef={ref} {...props} />)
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
  entityContainer: {},
  elementInDrag: {
    zIndex: theme.zIndex.drawer + 1,
    cursor: 'grabbing',
    boxShadow: theme.shadows[8],
    backgroundColor: theme.standards.colors.gray[300],
  },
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

const EntityList = ({ classes, projectId, showControls, selectedItem, viewStore }) => {
  const { data: project } = useProject(projectId)
  const { mutate: updateEntity, isLoading: isUpdating } = useUpdateEntity()
  const { mutate: deleteEntity, isLoading: isDeleting } = useDeleteEntity()
  const { mutate: rearrangeEntity } = useRearrangeEntity()
  const { mutate: rearrangeGroup } = useRearrangeGroup()
  const { mutate: rearrangeFlow } = useRearrangeFlow()

  const busy = isUpdating || isDeleting
  const entities = project?.entities || []
  const hasEntities = entities.length > 0
  const [entitiesCollapsed, setEntitiesCollapsed] = useState(new Set())

  const handleToggleEntity = useCallback(
    (entity) => () => {
      if (entitiesCollapsed.has(entity.id)) entitiesCollapsed.delete(entity.id)
      else entitiesCollapsed.add(entity.id)
      setEntitiesCollapsed(new Set(entitiesCollapsed))
    },
    [entitiesCollapsed],
  )
  const handleAddEntity = useCallback(
    (project) => () => {
      openCreateEntityModal({
        projectId: project?.id,
      })
    },
    [],
  )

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
        // TODO refresh project directly in react query
        // await getProject(project.id)
      },
    })
  }, [selectedItem, updateEntity, viewStore])

  const handleShowEntityMenu = useCallback(
    (entity) => (event) => {
      viewStore.setSelected(entity)
      viewStore.toggleEntityContextMenu(event.currentTarget)
    },
    [viewStore],
  )

  const handleDeleteEntity = useCallback(() => {
    viewStore.toggleEntityContextMenu()
    openConfirmDialog({
      title: `Delete '${viewStore.selectedName}'?`,
      message: 'Are you sure you want to delete this item?',
      destructive: true,
      onConfirm: async () => {
        await deleteEntity(selectedItem)
        // TODO refresh project directly in react query
        // await getProject(project.id)
      },
    })
  }, [deleteEntity, selectedItem, viewStore])

  const handleAddFlow = useCallback(
    (entity) => () => {
      openCreateFlowModal({
        projectId: project?.id,
        onConfirm: async () => {
          // TODO refresh project directly in react query
          // await getProject(project.id)
        },
      })
    },
    [project],
  )

  const handleAddGroup = useCallback(
    (entity) => () => {
      openCreateGroupDialog({
        projectId: entity.projectId,
        entityId: entity.id,
      })
    },
    [],
  )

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
        if (result.type === 'ENTITY') {
          rearrangeEntity({
            entityId: draggableId,
            projectId: project?.id,
            position: newIndex,
          })
        } else if (result.type === 'FLOWGROUP') {
          rearrangeGroup({
            groupId: draggableId,
            entityId: newParentId,
            projectId: project?.id,
            position: newIndex,
          })
        } else if (result.type === 'FLOW') {
          rearrangeFlow({
            flowId: draggableId,
            groupId: newParentId,
            projectId: project?.id,
            position: newIndex,
          })
        }
      }
    },
    [project, rearrangeEntity, rearrangeGroup, rearrangeFlow],
  )

  const entityActions = (project) => [
    {
      id: 'add-entity',
      tooltip: 'Add Entity',
      icon: <BusinessIcon />,
      onClick: handleAddEntity(project),
    },
  ]
  const groupActions = (entity) => [
    {
      id: 'add-group',
      tooltip: 'Add Group',
      icon: <CreateNewFolderIcon />,
      onClick: handleAddGroup(entity),
    },
  ]
  const flowActions = (entity) => [
    { id: 'add=flow', tooltip: 'Add Flow', icon: <AddIcon />, onClick: handleAddFlow(entity) },
  ]

  const emptyStateProps = {
    description: <Typography variant="caption">This project is empty.</Typography>,
    size: 'narrow',
    image: <EmptyInboxImage />,
    imageWidth: 80,
    imageHeight: 80,
    isLoading: busy,
    // primaryAction: <Chip className={classes.chip} icon={<AddIcon />} size="small" variant="outlined" label="Add New Entity" onClick={handleAddEntity(project)} />,
  }

  return (
    <Observer>
      {() => (
        <>
          <DragDropContext onDragEnd={handleDragEnd}>
            {hasEntities ? (
              <Droppable droppableId={projectId} type="ENTITY">
                {(provided, snapshot) => (
                  <div ref={provided.innerRef}>
                    <List
                      disablePadding
                      className={snapshot.isDraggingOver ? classes.containerInDrag : ''}
                    >
                      {entities.map((entity, index) => (
                        <Draggable
                          key={`draggable-entity-${entity.id}`}
                          draggableId={entity.id}
                          index={index}
                          type="ENTITY"
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={cn(
                                'entity',
                                classes.groupContainer,
                                provided.draggableProps.style,
                                {
                                  [classes.elementInDrag]: snapshot.isDragging,
                                },
                              )}
                            >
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
                              <Collapse
                                in={!entitiesCollapsed.has(entity.id)}
                                timeout="auto"
                                unmountOnExit
                              >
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
                            </div>
                          )}
                        </Draggable>
                      ))}
                    </List>
                  </div>
                )}
              </Droppable>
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

const mapStateToProps = (stores) => ({
  viewStore: stores.viewStore,
  selectedItem: stores.viewStore.selected,
})

export default compose(withStyles(styles), inject(mapStateToProps))(EntityList)

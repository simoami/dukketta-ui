import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { NavLink } from 'react-router-dom'
import { withStyles } from '@material-ui/core/styles'
// Components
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
import { openConfirmDialog } from 'components/ConfirmationDialog'
import { openRenameDialog } from 'components/Dialogs/RenameDialog'
import { compose } from 'recompose'
import SidebarRow from 'layouts/components/Sidebar/components/SidebarRow'

const styles = theme => ({
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  containerInDrag: {},
  danger: {
    color: theme.palette.error.main,
  },
})

const AdapterNavLink = React.forwardRef((props, ref) => (
  <NavLink innerRef={ref} {...props} />
))
AdapterNavLink.displayName = 'AdapterNavLink'

const EntityList = ({
  classes, selectedItem, deleteEntity, updateEntity, findEntities, viewStore, entities, busy,
}) => {
  const handleAddEntity = useCallback(() => {
    viewStore.setSelected(null)
    viewStore.toggleCreateEntityDialog()
  }, [viewStore])

  const handleRenameEntity = useCallback(() => {
    viewStore.toggleEntityContextMenu()
    openRenameDialog({
      title: `Rename '${viewStore.selectedName}'?`,
      value: viewStore.selectedName,
      onConfirm: async (name) => {
        const data = {
          id: selectedItem.id,
          name,
        }
        const entity = await updateEntity(data)
        await findEntities(entity.projectId)
      },
    })
  }, [findEntities, selectedItem, updateEntity, viewStore])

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
      onConfirm: () => deleteEntity(selectedItem),
    })
  }, [deleteEntity, selectedItem, viewStore])

  return (
    <Observer>
      {
        () => (
          <>
            <List disablePadding>
              {entities.map((entity, index) => (
                <SidebarRow
                  key={`entity-${index}`}
                  size="small"
                  primary={entity.name}
                  icon={BusinessIcon}
                  button
                  component={AdapterNavLink}
                  to={`/entities/${entity.id}`}
                  // onClick={() => onFlowSelect(flow)}
                  action={{
                    icon: MoreVertIcon,
                    className: 'show-on-hover',
                    tooltip: 'Options',
                    onClick: handleShowEntityMenu(entity),
                  }}
                />
              ))}
              {entities.length === 0 && !busy && (
                <SidebarRow
                  size="small"
                  secondary={
                    <Typography variant="caption" align="center">
                      No entities in project
                    </Typography>
                  }
                  button
                  onClick={handleAddEntity}
                />
              )}
            </List>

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
        )
      }
    </Observer>
  )
}

EntityList.propTypes = {
  classes: PropTypes.object.isRequired,
  entities: PropTypes.arrayOf(PropTypes.object),
  busy: PropTypes.bool,
  viewStore: PropTypes.object,
  selectedItem: PropTypes.object,
  deleteEntity: PropTypes.func.isRequired,
  updateEntity: PropTypes.func.isRequired,
  findEntities: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  project: stores.projectStore.item,
  entities: stores.entityStore.items,
  busy: stores.entityStore.busy,
  viewStore: stores.viewStore,
  selectedItem: stores.viewStore.selected,
  deleteEntity: stores.entityStore.destroy,
  updateEntity: stores.entityStore.update,
  findEntities: stores.entityStore.getAllByProjectId,
})

export default compose(
  withStyles(styles),
  inject(mapStateToProps)
)(EntityList)

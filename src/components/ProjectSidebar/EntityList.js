import React from 'react'
import PropTypes from 'prop-types'
import { inject, observer } from 'mobx-react'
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
import FileCopyIcon from '@material-ui/icons/FileCopy'
import BusinessIcon from '@material-ui/icons/Business'
import DrawerRow from 'components/Drawer/DrawerRow'

const styles = theme => ({
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  containerInDrag: {},
  danger: {
    color: theme.palette.error.main,
  },
})

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  flowStore: stores.flowStore,
  updateEntityById: stores.entityStore.updateById,
  destroyEntity: stores.entityStore.destroy,
  project: stores.projectStore.item,
  busy: stores.entityStore.busy,
  entities: stores.entityStore.items,
})

const AdapterNavLink = React.forwardRef((props, ref) => (
  <NavLink innerRef={ref} {...props} />
))
AdapterNavLink.displayName = 'AdapterNavLink'

@inject(mapStateToProps)
@observer
class EntityList extends React.Component {
  state = {
    collapsedGroups: {},
  };

  onAddEntity = () => {
    const { viewStore } = this.props
    viewStore.setSelected(null)
    viewStore.toggleCreateEntityDialog()
  };

  onShowEntityMenu = entity => event => {
    this.props.viewStore.setSelected(entity)
    this.props.viewStore.toggleEntityContextMenu(event.currentTarget)
  };

  render () {
    const { classes, viewStore, entities, busy } = this.props

    return (
      <>
        <List disablePadding>
          {entities.map((entity, index) => (
            <DrawerRow
              key={`entity-${index}`}
              size="small"
              primary={entity.name}
              icon={BusinessIcon}
              button
              component={AdapterNavLink}
              to={`/entities/${entity.id}`}
              // onClick={() => this.onFlowSelect(flow)}
              action={{
                icon: MoreVertIcon,
                className: 'show-on-hover',
                tooltip: 'Options',
                onClick: this.onShowEntityMenu(entity),
              }}
            />
          ))}
          {entities.length === 0 && !busy && (
            <DrawerRow
              size="small"
              secondary={
                <Typography variant="caption" align="center">
                  No entities in project
                </Typography>
              }
              button
              onClick={this.onAddEntity}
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
          <MenuItem onClick={viewStore.toggleRenameEntityDialog}>
            <EditIcon className={classes.leftIcon} />
            Rename
          </MenuItem>
          <Divider role="separator" aria-hidden="true" />
          <MenuItem className={classes.danger} onClick={viewStore.toggleDeleteEntityPrompt}>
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
    )
  }
}

EntityList.propTypes = {
  classes: PropTypes.object.isRequired,
  entities: PropTypes.arrayOf(PropTypes.object),
  busy: PropTypes.bool,
  viewStore: PropTypes.object,
  // projectId: PropTypes.string,
  // flowStore: PropTypes.object,
}

export default withStyles(styles)(EntityList)

import React from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'
import List from '@material-ui/core/List'
// import CloseIcon from '@material-ui/icons/Close';
import PersonIcon from '@material-ui/icons/Person'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import Fade from '@material-ui/core/Fade'
import DeleteIcon from '@material-ui/icons/Delete'
import SidebarRow from 'layouts/components/Sidebar/components/SidebarRow'

const useStyles = makeStyles(theme => ({
  avatarContainer: {
    minWidth: 32,
  },
  avatar: {
    width: 24,
    height: 24,
    background: theme.standards.colors.gray[300],
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 3,
    marginRight: theme.spacing(1),
  },
  role: {
    marginLeft: theme.spacing(1),
  },
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  danger: {
    color: theme.palette.error.main,
  },
}))

const MemberList = ({ project, viewStore, getProjectById, removeMember, selectedItem }) => {
  const classes = useStyles()

  const handleMemberContextMenu = member => e => {
    viewStore.setSelected(member)
    viewStore.toggleMemberContextMenu(e.currentTarget)
  }

  const handleRemoveMember = async () => {
    viewStore.toggleMemberContextMenu()
    await removeMember(project, selectedItem.id)
    await getProjectById(project.id)
  }

  return (
    <Observer>
      {() => (
        <>
          <List>
            {project &&
              project.projectMemberships.map(m => (
                <SidebarRow
                  key={m.id}
                  primary={m.name}
                  icon={
                    <div className={classes.avatar}>
                      <PersonIcon />
                    </div>
                  }
                  // button={!m.isOwner}
                  disableGutters
                  action={m.isOwner ? {
                    component: (
                      <Typography
                        variant="overline"
                        className={classes.role}
                      >
                        {m.isOwner && 'Owner'}
                      </Typography>
                    ),
                  }
                    : { tooltip: 'Options', onClick: handleMemberContextMenu(m) }}
                  onClick={() => { }}
                />

                // <ListItem key={m.id} disableGutters divider>
                //   <ListItemAvatar className={classes.avatarContainer}>
                //     <Avatar aria-label="Entity" className={classes.avatar}>
                //       <PersonIcon />
                //     </Avatar>
                //   </ListItemAvatar>
                //   <ListItemText
                //     primary={
                //       <>
                //         <Typography variant="subtitle1" display="inline">
                //           {m.name}
                //         </Typography>
                //         <Typography variant="overline" className={classes.role}>
                //           {m.role.name}
                //         </Typography>
                //       </>
                //     }
                //   />
                //   <ListItemSecondaryAction className={classes.optionsAction}>
                //     {/* <IconButton
                //   aria-label="Options"
                //   aria-owns={open ? 'menu-appbar' : null}
                //   aria-haspopup="true"
                //   onClick={e => this.onShowEntityMenu(item)(e)}
                // >
                //  <MoreVertIcon viewBox="-2 -2 28 28" />
                // </IconButton> */}
                //   </ListItemSecondaryAction>
                // </ListItem>
              ))}
          </List>
          <Menu
            MenuListProps={{ disablePadding: true, dense: true }}
            getContentAnchorEl={null}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            TransitionComponent={Fade}
            anchorEl={viewStore.memberContextMenuEl}
            open={viewStore.isMemberContextMenuShown}
            onClose={viewStore.toggleMemberContextMenu}
          >
            <MenuItem className={classes.danger} onClick={handleRemoveMember}>
              <DeleteIcon className={classes.leftIcon} />
              Remove
            </MenuItem>
          </Menu>
        </>
      )}
    </Observer>
  )
}

MemberList.propTypes = {
  project: PropTypes.object,
  selectedItem: PropTypes.object,
  getProjectById: PropTypes.func.isRequired,
  removeMember: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  project: stores.projectStore.item,
  selectedItem: stores.viewStore.selected,
  getProjectById: stores.projectStore.getById,
  removeMember: stores.projectStore.removeMember,
  viewStore: stores.viewStore,
})

export default compose(inject(mapStateToProps))(MemberList)

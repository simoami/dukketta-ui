import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
// import CloseIcon from '@material-ui/icons/Close';
import MoreVertIcon from '@material-ui/icons/MoreVert'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import Fade from '@material-ui/core/Fade'
import DeleteIcon from '@material-ui/icons/Delete'
import { IconButton } from '@material-ui/core'
import Avatar from 'components/Avatar'
import { grey } from '@material-ui/core/colors'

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
    // marginLeft: theme.spacing(1),
    ...theme.typography.overline,
    lineHeight: 1.7,
  },
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  danger: {
    color: theme.palette.error.main,
  },
  tag: {
    ...theme.typography.overline,
    fontWeight: theme.typography.fontWeightMedium,
    display: 'inline-block',
    background: grey[200],
    borderRadius: 16,
    marginLeft: theme.spacing(1),
    padding: theme.spacing(0, 1),
    lineHeight: 2,
  },
  avatarBlock: {
    display: 'flex',
    alignItems: 'center',
  },
  smallAvatar: {
    width: theme.spacing(3),
    height: theme.spacing(3),
    marginRight: theme.spacing(1),
  },
  row: {
    borderBottom: `1px solid ${theme.palette.divider}`,
    '&:last-child': {
      border: 0,
    },
  },
  nameCell: {
    display: 'table-cell',
    width: '100%',
    padding: theme.spacing(1, 0.5, 1, 1),
  },
  actionCell: {
    display: 'table-cell',
    paddingRight: theme.spacing(0.5),
  },
}))

const MemberList = ({ project, profile, viewStore, getProjectById, removeMember, selectedItem, roleFilter = () => true, ...rest }) => {
  const classes = useStyles()
  const userId = profile && profile.id
  const getAvatarCell = useCallback((membership, userId) => {
    const isCurrentUser = userId === membership.user.id
    const { user: { name, profilePicture } } = membership
    return (
      <div className={classes.avatarBlock}>
        <Avatar
          className={classes.smallAvatar}
          aria-label="Avatar"
          color="light"
          // name={name}
          alt={name}
          src={profilePicture}
        />
        <div>
          {membership.user.name}
          <div className={classes.role}>
            {membership.isOwner ? 'Owner' : membership.role.name}
          </div>
        </div>
        {isCurrentUser ? <span className={classes.tag}>You</span> : null}
      </div>
    )
  }, [classes.avatarBlock, classes.role, classes.smallAvatar, classes.tag])

  const handleMemberContextMenu = useCallback(member => e => {
    viewStore.setSelected(member)
    viewStore.toggleMemberContextMenu(e.currentTarget)
  }, [viewStore])

  const handleRemoveMember = async () => {
    viewStore.toggleMemberContextMenu()
    await removeMember(project, selectedItem.membershipId)
    await getProjectById(project.id)
  }

  return (
    <Observer>
      {() => (
        <>
          <div className={classes.table} aria-label="project collaborators" {...rest}>
            {project &&
                project.projectMemberships.filter(roleFilter).map(membership => (
                  <div className={classes.row} key={membership.id}>
                    <div className={classes.nameCell}>
                      {getAvatarCell(membership, userId)}
                    </div>
                    <div className={classes.actionCell}>
                      {!membership.isOwner
                        ? (
                          <IconButton onClick={handleMemberContextMenu(membership)}>
                            <MoreVertIcon />
                          </IconButton>
                        )
                        : null}
                    </div>
                  </div>
                ))}
          </div>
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
  profile: PropTypes.object,
  project: PropTypes.object,
  selectedItem: PropTypes.object,
  roleFilter: PropTypes.func,
  getProjectById: PropTypes.func.isRequired,
  removeMember: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  profile: stores.userStore.profile,
  project: stores.projectStore.item,
  selectedItem: stores.viewStore.selected,
  getProjectById: stores.projectStore.getById,
  removeMember: stores.projectStore.removeMember,
  viewStore: stores.viewStore,
})

export default compose(inject(mapStateToProps))(MemberList)

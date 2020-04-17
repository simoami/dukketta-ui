import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'
// import CloseIcon from '@material-ui/icons/Close';
import MoreVertIcon from '@material-ui/icons/MoreVert'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import Fade from '@material-ui/core/Fade'
import DeleteIcon from '@material-ui/icons/Delete'
import { TableBody, Table, TableRow, TableCell, IconButton } from '@material-ui/core'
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
    marginLeft: theme.spacing(1),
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
}))

const MemberList = ({ project, profile, viewStore, getProjectById, removeMember, selectedItem, ...rest }) => {
  const classes = useStyles()
  const userId = profile && profile.id
  const getAvatarCell = useCallback((member, userId) => {
    const isCurrentUser = userId === member.user.id
    const { user: { name, profilePicture } } = member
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
        <span>{member.user.name}</span>
        {isCurrentUser ? <span className={classes.tag}>You</span> : null}
      </div>
    )
  }, [classes])

  const handleMemberContextMenu = member => e => {
    viewStore.setSelected(member)
    viewStore.toggleMemberContextMenu(e.currentTarget)
  }

  const handleRemoveMember = async () => {
    viewStore.toggleMemberContextMenu()
    await removeMember(project, selectedItem.membershipId)
    await getProjectById(project.id)
  }

  return (
    <Observer>
      {() => (
        <>
          <Table size="small" className={classes.table} aria-label="project collaborators" {...rest}>
            <TableBody>
              {project &&
                project.projectMemberships.map(membership => (
                  <TableRow key={membership.id}>
                    <TableCell component="th" scope="row">
                      {getAvatarCell(membership, userId)}
                    </TableCell>
                    <TableCell align="right">
                      {membership.isOwner
                        ? (
                          <Typography variant="overline" className={classes.role}>
                            Owner
                          </Typography>
                        )
                        : (
                          <IconButton onClick={handleMemberContextMenu(membership)}>
                            <MoreVertIcon />
                          </IconButton>
                        )}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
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

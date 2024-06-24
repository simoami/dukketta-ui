import React, { useState, useCallback, useEffect } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import compose from '@shopify/react-compose'
import { formatDistanceToNow } from '@/core/helpers/common'
import { makeStyles } from '@material-ui/core/styles'
import { yellow, grey } from '@material-ui/core/colors'
import Table from '@material-ui/core/Table'
import TableRow from '@material-ui/core/TableRow'
import TableBody from '@material-ui/core/TableBody'
import TableCell from '@material-ui/core/TableCell'
import TableHead from '@material-ui/core/TableHead'
import ListItem from '@material-ui/core/ListItem'
import ListItemAvatar from '@material-ui/core/ListItemAvatar'
import ListItemText from '@material-ui/core/ListItemText'
import IconButton from '@material-ui/core/IconButton'
import DeleteIcon from '@material-ui/icons/Delete'
import HowToRegIcon from '@material-ui/icons/HowToReg'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import Avatar from '@/components/Avatar'
import MoreVertIcon from '@material-ui/icons/MoreVert'
import MailOutlineIcon from '@material-ui/icons/MailOutline'
import SwapHorizIcon from '@material-ui/icons/SwapHoriz'
import { openConfirmDialog } from '@/components/ConfirmationDialog'
import { TextField } from '@material-ui/core'
import { useProfile } from '@/core/api/users'
import TransferOwnershipDialog from './TransferOwnershipDialog'

const ROLE_ACCOUNT_OWNER = 'account_owner'

const useStyles = makeStyles((theme) => ({
  root: {},
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  danger: {
    color: theme.palette.error.main,
  },
  pendingIcon: {
    width: 12,
    height: 12,
  },
  badge: {
    backgroundColor: yellow[900],
    color: theme.palette.common.white,
  },
  emptyTable: {
    ...theme.typography.caption,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
  tag: {
    ...theme.typography.overline,
    fontWeight: theme.typography.fontWeightMedium,
    display: 'inline-block',
    background: grey[200],
    borderRadius: 16,
    margin: theme.spacing(0, 1),
    padding: theme.spacing(0, 1),
    lineHeight: 2,
  },
}))

const getAvatar = (rowData, classes) => {
  const {
    user: { name, profilePicture },
  } = rowData
  return (
    <Avatar
      aria-label="Avatar"
      color="light"
      name={name}
      alt={name}
      src={profilePicture}
      primaryBadgeIcon={
        !rowData.accepted ? <MailOutlineIcon className={classes.pendingIcon} /> : null
      }
      primaryBadgeProps={{
        classes: { badge: classes.badge },
      }}
    />
  )
}

const MemberList = ({
  members,
  selectedItem,
  getMembers,
  updateMember,
  reactivateMember,
  deactivateMember,
  deleteMember,
  reinviteMember,
  getMembershipRoles,
  viewStore,
  ...rest
}) => {
  const classes = useStyles()
  const { data: profile } = useProfile()

  const userId = profile && profile.id
  const role = selectedItem && selectedItem.role && selectedItem.role.slug
  // cannot deactivate account owners and current user
  const isCurrentUser = !!(selectedItem && selectedItem.user && selectedItem.user.id === userId)
  const canTransferOwnership = !!(selectedItem && role === ROLE_ACCOUNT_OWNER)
  const canDeactivateOrDelete = !isCurrentUser && role !== ROLE_ACCOUNT_OWNER
  const canDelete = !!(
    selectedItem &&
    selectedItem.deletedAt &&
    canDeactivateOrDelete &&
    !isCurrentUser
  ) // && [MEMBER_STATUS_PENDING, MEMBER_STATUS_INACTIVE].includes(selectedItem.status))
  const canDeactivate = canDeactivateOrDelete && !canDelete
  const canReactivate = !!(selectedItem && selectedItem.deletedAt)
  const canReinvite = !!(selectedItem && !selectedItem.accepted)
  const canLeave = false // role !== ROLE_ACCOUNT_OWNER && isCurrentUser
  const [actionMenuAnchorEl, setActionMenuAnchorEl] = useState(null)
  const [transferOwnershipShown, setTransferOwnershipShown] = useState(false)
  const [roles, setRoles] = useState([])

  const loadData = useCallback(async () => {
    const userRoles = await getMembershipRoles()
    setRoles(userRoles.filter((r) => r.slug !== ROLE_ACCOUNT_OWNER))
  }, [getMembershipRoles])

  const canChangeRoleFor = useCallback(
    (member) => member.userId !== userId && member.role.slug !== ROLE_ACCOUNT_OWNER,
    [userId],
  )
  const handleCloseTransferOwnership = useCallback(() => setTransferOwnershipShown(false), [])
  const handleOpenActionMenu = useCallback(
    (member) => (e) => {
      viewStore.setSelected(member)
      setActionMenuAnchorEl(e.currentTarget)
    },
    [viewStore],
  )
  const handleCloseActionMenu = useCallback(() => setActionMenuAnchorEl(null), [])
  const handleChangeRoleFor = useCallback(
    (member) => async (e, r) => {
      await updateMember(member.id, { roleId: e.target.value })
      await getMembers({ withArchived: true })
    },
    [getMembers, updateMember],
  )

  const handleReactivateMember = useCallback(async () => {
    handleCloseActionMenu()
    await reactivateMember(selectedItem)
    await getMembers({ withArchived: true })
  }, [getMembers, handleCloseActionMenu, reactivateMember, selectedItem])

  const handleTransferOwnership = useCallback(() => {
    setTransferOwnershipShown(true)
    handleCloseActionMenu()
    // openConfirmDialog({
    //   title: 'Transfer ownership?',
    //   message: 'By delegating ownership to another member, you  will lose all admin privileges. Are you sure you want to procees?',
    //   destructive: true,
    //   onConfirm: async () => {
    //     canTransferOwnership ? await deleteMember(selectedItem) : await deactivateMember(selectedItem)
    //     await getMembers()
    //   },
    // })
  }, [handleCloseActionMenu])

  const handleDeactivateOrDeleteMember = useCallback(() => {
    handleCloseActionMenu()
    openConfirmDialog({
      title:
        selectedItem &&
        (canDelete
          ? `Delete '${selectedItem.user.name}'?`
          : `Deactivate '${selectedItem.user.name}'?`),
      message: canDelete
        ? 'Are you sure you want to remove this member from the account?'
        : 'Are you sure you want to deactivate access to this member?',
      destructive: true,
      onConfirm: async () => {
        canDelete ? await deleteMember(selectedItem) : await deactivateMember(selectedItem)
        await getMembers({ withArchived: true })
      },
    })
  }, [canDelete, deactivateMember, deleteMember, getMembers, handleCloseActionMenu, selectedItem])

  const handleLeaveOrganization = useCallback(
    async (e) => {
      handleCloseActionMenu()
      const {
        currentMembership: {
          organization: { name },
        },
      } = profile
      openConfirmDialog({
        title: `Leave ${name}?`,
        message:
          'Are you sure you want to leave? Once you leave an Organization, you will no longer have access to its projects. You can only rejoin by invitation from an administrator',
        destructive: true,
        onConfirm: async () => {
          await deleteMember(selectedItem)
          await getMembers({ withArchived: true })
        },
      })
    },
    [deleteMember, getMembers, handleCloseActionMenu, profile, selectedItem],
  )

  const handleResendInvitation = async () => {
    handleCloseActionMenu()
    reinviteMember(selectedItem)
  }

  useEffect(() => {
    loadData()
  }, [loadData])

  const avatarCell = (member, index) => {
    const isOwner = profile && profile.id === member.user.id
    return (
      <ListItem
        key={index}
        dense
        disableGutters
        // onClick={onSelectFn(member.id)}
      >
        <ListItemAvatar classes={{ root: classes.listItemIconWrapper }}>
          {getAvatar(member, classes)}
        </ListItemAvatar>
        <ListItemText
          primary={
            isOwner ? (
              <>
                {member.user.name}
                <span className={classes.tag}>You</span>
              </>
            ) : (
              member.user.name
            )
          }
          secondary={member.title}
        />
      </ListItem>
    )
  }

  const actionMenu = (
    <Menu
      getContentAnchorEl={null}
      anchorEl={actionMenuAnchorEl}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      open={Boolean(actionMenuAnchorEl)}
      onClose={handleCloseActionMenu}
    >
      {canTransferOwnership && (
        <MenuItem className={classes.danger} onClick={handleTransferOwnership}>
          <SwapHorizIcon className={classes.leftIcon} />
          Transfer Ownership
        </MenuItem>
      )}
      {canReinvite && (
        <MenuItem onClick={handleResendInvitation}>
          <MailOutlineIcon className={classes.leftIcon} />
          Resend Invite
        </MenuItem>
      )}
      {canReactivate && (
        <MenuItem onClick={handleReactivateMember}>
          <HowToRegIcon className={classes.leftIcon} />
          Reactivate
        </MenuItem>
      )}
      {canDeactivate && (
        <MenuItem className={classes.danger} onClick={handleDeactivateOrDeleteMember}>
          <DeleteIcon className={classes.leftIcon} />
          Deactivate
        </MenuItem>
      )}
      {canLeave && (
        <MenuItem className={classes.danger} onClick={handleLeaveOrganization}>
          <DeleteIcon className={classes.leftIcon} />
          Leave Organization
        </MenuItem>
      )}
      {canDelete && (
        <MenuItem className={classes.danger} onClick={handleDeactivateOrDeleteMember}>
          <DeleteIcon className={classes.leftIcon} />
          {/* {canReinvite ? 'Cancel Invite' : 'Delete'} */}
          Delete
        </MenuItem>
      )}
    </Menu>
  )

  const transferOwnershipDialog = (
    <TransferOwnershipDialog open={transferOwnershipShown} onClose={handleCloseTransferOwnership} />
  )

  return (
    <Observer>
      {() => (
        <>
          <Table size="small" className={classes.table} aria-label="organization members" {...rest}>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Last Login</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.id}>
                  <TableCell component="th" scope="row">
                    {avatarCell(member)}
                  </TableCell>
                  <TableCell>
                    {!canChangeRoleFor(member) ? member.role.name : undefined}
                    {canChangeRoleFor(member) ? (
                      <TextField
                        select
                        margin="none"
                        size="small"
                        value={member.role.id}
                        onChange={handleChangeRoleFor(member)}
                      >
                        {roles.map((role) => (
                          <MenuItem key={`role-${role.id}`} value={role.id}>
                            {role.name}
                          </MenuItem>
                        ))}
                      </TextField>
                    ) : undefined}
                  </TableCell>
                  <TableCell>
                    {member.user.lastLogin
                      ? formatDistanceToNow(member.user.lastLogin, { addSuffix: true })
                      : '—'}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton onClick={handleOpenActionMenu(member)}>
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {!members.length && <div className={classes.emptyTable}>No members to display</div>}
          {actionMenu}
          {transferOwnershipDialog}
        </>
      )}
    </Observer>
  )
}

MemberList.propTypes = {
  members: PropTypes.arrayOf(PropTypes.object),
  selectedItem: PropTypes.object,
  getMembers: PropTypes.func.isRequired,
  updateMember: PropTypes.func.isRequired,
  reactivateMember: PropTypes.func.isRequired,
  deactivateMember: PropTypes.func.isRequired,
  deleteMember: PropTypes.func.isRequired,
  reinviteMember: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
  getMembershipRoles: PropTypes.func.isRequired,
}

const mapStateToProps = (stores) => ({
  viewStore: stores.viewStore,
  selectedItem: stores.viewStore.selected,
  getMembers: stores.memberStore.list,
  updateMember: stores.memberStore.update,
  reactivateMember: stores.memberStore.reactivate,
  deactivateMember: stores.memberStore.deactivate,
  deleteMember: stores.memberStore.destroy,
  reinviteMember: stores.memberStore.reinvite,
  getMembershipRoles: stores.memberStore.getMembershipRoles,
})

export default compose(inject(mapStateToProps))(MemberList)

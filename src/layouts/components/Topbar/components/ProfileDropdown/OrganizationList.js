import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject } from 'mobx-react'
import { compose } from 'recompose'
import { makeStyles, MenuItem, ListItemText, ListItemIcon, Divider, Collapse } from '@material-ui/core'
import CheckIcon from '@material-ui/icons/Check'
import { Link } from 'react-router-dom'
import { Trans } from 'react-i18next'
import SettingsIcon from '@material-ui/icons/Settings'
import ExpandLessIcon from '@material-ui/icons/ExpandLess'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import ExitToAppIcon from '@material-ui/icons/ExitToApp'
import { useToggleState } from 'core/helpers/hooks'
import { openConfirmDialog } from 'components/ConfirmationDialog'

const useStyles = makeStyles(theme => ({
  badge: {
    backgroundColor: theme.palette.secondary.main,
    fontSize: theme.typography.pxToRem(8),
    color: theme.palette.common.white,
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
    borderRadius: 12,
    display: 'inline-block',
    lineHeight: '1.8em',
    textTransform: 'uppercase',
    fontWeight: '500',
    letterSpacing: '1px',
    position: 'absolute',
    right: theme.spacing(2),
    boxSizing: 'border-box',
  },
}))
const OrganizationList = ({ profile, getProfile, joinMembership, deleteMembership }) => {
  const classes = useStyles()
  const [moreExpanded, toggleMoreExpanded] = useToggleState(false)
  const memberships = profile ? profile.memberships : []
  const membership = profile && profile.currentMembership
  const currentOrgId = membership ? profile.currentMembership.organization.id : null

  const handleOrgClick = useCallback(membership => async () => {
    if (!membership.accepted) await joinMembership(membership.id)
    window.location.href = membership.organization.baseUrl
  }, [joinMembership])

  const handleLeaveOrganization = useCallback(
    membership => async e => {
      e.preventDefault()
      const { name } = membership.organization
      openConfirmDialog({
        title: `Leave ${name}?`,
        message: 'Are you sure you want to leave? Once you leave an Organization, you will no longer have access to its projects. You can only rejoin by invitation from an administrator',
        destructive: true,
        onConfirm: async () => {
          await deleteMembership(membership)
          await getProfile()
        },
      })
    },
    [deleteMembership, getProfile],
  )

  return (
    <>
      {memberships.map(m => (
        <MenuItem key={`org-${m.organization.id}`} onClick={handleOrgClick(m)}>
          {currentOrgId === m.organization.id && (
            <ListItemIcon>
              <CheckIcon fontSize="small" />
            </ListItemIcon>
          )}
          <ListItemText
            inset={currentOrgId !== m.organization.id}
            primary={m.organization.name}
          />
          {!m.accepted && <div className={classes.badge}>Join</div>}
        </MenuItem>
      ))}
      <Divider role="separator" aria-hidden="true" />
      <MenuItem component={Link} to="/organization/settings">
        <ListItemIcon>
          <SettingsIcon />
        </ListItemIcon>
        <Trans i18nKey="navigation.organizations.settings.title" />
      </MenuItem>
      <MenuItem onClick={toggleMoreExpanded}>
        <ListItemText
          inset
          primary={<Trans i18nKey="common.labels.more" />}
        />
        {moreExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </MenuItem>
      <Collapse in={moreExpanded} timeout="auto" unmountOnExit>
        <MenuItem button className={classes.nested} onClick={handleLeaveOrganization(membership)}>
          <ListItemIcon>
            <ExitToAppIcon />
          </ListItemIcon>
          <ListItemText primary="Leave Organization" />
        </MenuItem>
      </Collapse>

    </>
  )
}

OrganizationList.propTypes = {
  profile: PropTypes.object,
  getProfile: PropTypes.func.isRequired,
  joinMembership: PropTypes.func.isRequired,
  deleteMembership: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  profile: stores.userStore.profile,
  getProfile: stores.userStore.getProfile,
  joinMembership: stores.memberStore.joinMembership,
  deleteMembership: stores.memberStore.destroy,
})

export default compose(inject(mapStateToProps))(OrganizationList)

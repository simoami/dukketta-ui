import { FC, MouseEventHandler, useCallback, useEffect } from 'react'
import PropTypes from 'prop-types'
import { inject } from 'mobx-react'
import compose from '@shopify/react-compose'
import {
  makeStyles,
  MenuItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Collapse,
  ListItem,
  List,
  fade,
} from '@material-ui/core'
import CheckIcon from '@material-ui/icons/Check'
import { Link, useRouteMatch } from 'react-router-dom'
import { Trans } from 'react-i18next'
import {
  FiSettings as SettingsIcon,
  FiLogOut as LogoutIcon,
  FiUsers as MembersIcon,
} from 'react-icons/fi'
import { BsArrowLeftRight as SwitchIcon } from 'react-icons/bs'
import ExpandLessIcon from '@material-ui/icons/ExpandLess'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import { useToggleState } from '@/core/helpers/hooks'
import { openConfirmDialog } from '@/components/ConfirmationDialog'
import Avatar from '@/components/Avatar'
import { useProfile } from '@/core/api/users'
import { Membership } from '@/core/types'

const useStyles = makeStyles((theme) => ({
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
    fontWeight: 500,
    letterSpacing: '1px',
    position: 'absolute',
    right: theme.spacing(2),
    boxSizing: 'border-box',
  },
  orgMenu: {
    width: '100%',
    maxHeight: 220,
    overflowY: 'auto',
  },
  noSpacing: {
    padding: 0,
    margin: 0,
  },
  checked: {
    color: theme.palette.secondary.main,
  },
  avatar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
    height: 24,
    borderRadius: 3,
    margin: theme.spacing(0.25, 0),
    color: theme.palette.common.white,
    backgroundColor: fade(theme.palette.common.white, 0.1),
  },
}))

interface OrganizationListProps {
  joinMembership: (id: string) => void
  deleteMembership: (membership: Membership) => void
}

const OrganizationList: FC<OrganizationListProps> = ({ joinMembership, deleteMembership }) => {
  const classes = useStyles()
  const match = useRouteMatch<{ tenantId: string }>()
  const [moreExpanded, toggleMoreExpanded] = useToggleState(false)
  const [switchOrgExpanded, toggleSwitchOrgExpanded, setSwitchOrgBlock] = useToggleState(false)
  const { data: profile } = useProfile()

  const memberships = profile?.memberships ?? []
  const membership = profile?.currentMembership
  const currentOrgId = membership?.organization.id ?? null
  const hasOrganization = !!currentOrgId

  const handleOrgClick = useCallback<(membership: Membership) => MouseEventHandler<HTMLElement>>(
    (membership) => async () => {
      if (!membership.accepted) await joinMembership(membership.id)
      // window.location.href = membership.organization.baseUrl
      window.location.href = `/${membership?.organization.subdomain}`
    },
    [joinMembership],
  )

  const handleLeaveOrganization = useCallback<MouseEventHandler<HTMLElement>>(
    async (e) => {
      e.preventDefault()
      if (!membership?.organization) return
      const { name } = membership.organization
      openConfirmDialog({
        title: `Leave ${name}?`,
        message:
          'Are you sure you want to leave? Once you leave an Organization, you will no longer have access to its projects. You can only rejoin by invitation from an administrator',
        destructive: true,
        onConfirm: async () => {
          await deleteMembership(membership)
          // await getProfile()
        },
      })
    },
    [deleteMembership],
  )

  useEffect(() => {
    if (!hasOrganization) {
      setSwitchOrgBlock(true)
    }
  }, [hasOrganization, setSwitchOrgBlock])
  const switchOrgBlock = (
    <>
      <MenuItem onClick={toggleSwitchOrgExpanded}>
        <ListItemIcon>
          <SwitchIcon fontSize="large" />
        </ListItemIcon>
        <ListItemText
          inset
          className={classes.noSpacing}
          primary={<Trans i18nKey="navigation.organizations.switchOrg.title" />}
        />
        {switchOrgExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </MenuItem>
      <Collapse in={switchOrgExpanded} timeout="auto" unmountOnExit>
        <ListItem disableGutters className={classes.noSpacing}>
          <List disablePadding className={classes.orgMenu}>
            {memberships.map((m) => (
              <MenuItem dense key={`org-${m.organization.id}`} onClick={handleOrgClick(m)}>
                <ListItemIcon>
                  <Avatar
                    className={classes.avatar}
                    size="small"
                    variant="rounded"
                    name={m.organization.name}
                    alt={m.organization.name}
                    color="dark"
                  />
                </ListItemIcon>
                <ListItemText primary={m.organization.name} />
                {currentOrgId === m.organization.id && (
                  <CheckIcon fontSize="small" className={classes.checked} />
                )}
                {!m.accepted && <div className={classes.badge}>Join</div>}
              </MenuItem>
            ))}
          </List>
        </ListItem>
      </Collapse>
    </>
  )
  if (!hasOrganization) {
    return switchOrgBlock
  }
  return (
    <>
      <MenuItem component={Link} to={`/${match.params.tenantId}/settings/organization`}>
        <ListItemIcon>
          <SettingsIcon fontSize="large" />
        </ListItemIcon>
        <Trans i18nKey="navigation.organizations.settings.title" />
      </MenuItem>
      <MenuItem component={Link} to={`/${match.params.tenantId}/settings/organization/members`}>
        <ListItemIcon>
          <MembersIcon fontSize="large" />
        </ListItemIcon>
        <Trans i18nKey="navigation.organizations.members.title" />
      </MenuItem>
      <Collapse in={moreExpanded} timeout="auto" unmountOnExit>
        <MenuItem button onClick={handleLeaveOrganization}>
          <ListItemIcon>
            <LogoutIcon fontSize="large" />
          </ListItemIcon>
          <ListItemText primary="Leave Organization" />
        </MenuItem>
      </Collapse>
      <MenuItem onClick={toggleMoreExpanded}>
        <ListItemText
          inset
          className={classes.noSpacing}
          primary={<Trans i18nKey={moreExpanded ? 'common.labels.less' : 'common.labels.more'} />}
        />
        {moreExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </MenuItem>
      <Divider role="separator" aria-hidden="true" />
      {switchOrgBlock}
    </>
  )
}

OrganizationList.propTypes = {
  joinMembership: PropTypes.func.isRequired,
  deleteMembership: PropTypes.func.isRequired,
}

const mapStateToProps = (stores: any) => ({
  joinMembership: stores.memberStore.joinMembership,
  deleteMembership: stores.memberStore.destroy,
})

export default compose(inject(mapStateToProps))(OrganizationList)

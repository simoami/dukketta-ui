import { FC, MouseEventHandler, PropsWithChildren, ReactNode, useCallback, useState } from 'react'
import PropTypes from 'prop-types'
import {
  fade,
  Menu,
  ButtonBase,
  ListItemIcon,
  Divider,
  MenuItem,
  ListItem,
  MuiThemeProvider,
} from '@material-ui/core'
import { inject, Observer } from 'mobx-react'
import compose from '@shopify/react-compose'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core/styles'
// import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import { BsChevronDown as ExpandMoreIcon } from 'react-icons/bs'
import { FiUser as UserIcon, FiLogOut as LogoutIcon } from 'react-icons/fi'
import { Trans } from 'react-i18next'
import { useProfile } from '@/core/api/users'
import Avatar from '@/components/Avatar'
import { Link, useRouteMatch } from 'react-router-dom'
import { theme } from '../LightTheme'
import OrganizationList from '../Topbar/components/ProfileDropdown/OrganizationList'
import { Theme } from '@tanstack/react-query-devtools/build/lib/theme'

const useAvatarRowStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    alignItems: 'center',
  },
  contentWrapper: {
    marginLeft: theme.spacing(1.5),
    overflow: 'hidden',
    textAlign: 'left',
  },
  primary: {
    ...theme.typography.body1,
    lineHeight: 1.2,
    fontWeight: theme.typography.fontWeightMedium,
    // color: theme.palette.common.white,
    textShadow: '0 0 6px rgba(255, 255, 255, 0)',
    transition: '0.15s text-shadow linear',
  },
  secondary: {
    ...theme.typography.body2,
    lineHeight: '16px',
    transition: '0.15s color linear',
  },
}))

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    alignItems: 'stretch',
  },
  button: {
    textTransform: 'none',
    minWidth: 'unset',
    minHeight: 'unset',
    padding: 0,
    borderRadius: 0,
    paddingRight: theme.spacing(1 / 2),
    '&:active,&:focus,&:hover': {
      '& $usernameOrEmail': {
        color: theme.palette.grey[200],
        outline: 'none',
      },
    },
  },
  avatar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    // borderRadius: 3,
    margin: theme.spacing(0.25, 0),
    color: theme.palette.common.white,
    backgroundColor: fade(theme.palette.common.white, 0.1),
  },
  twisty: {
    color: theme.palette.common.white,
    width: 12,
    height: 12,
    marginLeft: 2,
    transition: theme.transitions.create('transform', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.complex,
    }),
  },
  twistyExpanded: {
    transform: 'rotateX(180deg)',
  },
  orgAndUserWrapper: {
    marginLeft: theme.spacing(1.5),
    overflow: 'hidden',
    textAlign: 'left',
  },
  orgOrUsername: {
    ...theme.typography.body1,
    lineHeight: 1.2,
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.palette.common.white,
    textShadow: '0 0 6px rgba(255, 255, 255, 0)',
    transition: '0.15s text-shadow linear',
  },
  usernameOrEmail: {
    ...theme.typography.body2,
    lineHeight: '16px',
    transition: '0.15s color linear',
  },
  menu: {
    minWidth: 250,
  },
  menuList: {
    paddingBottom: theme.spacing(0.5),
  },
  menuListItemIcon: {
    minWidth: 36,
  },
  avatarRowWrapper: {
    outline: 0,
    padding: theme.spacing(1.5, 2, 1),
  },
  profileName: {
    fontSize: theme.typography.body2.fontSize,
  },
}))

interface AvatarRowProps {
  avatar: ReactNode
  primary: ReactNode
  secondary: ReactNode
  primaryTypography?: string
  secondaryTypography?: string
}
const AvatarRow: FC<AvatarRowProps> = ({
  avatar,
  primary,
  secondary,
  primaryTypography,
  secondaryTypography,
}) => {
  const classes = useAvatarRowStyles()

  return (
    <div className={classes.root}>
      {avatar}
      <div className={classes.contentWrapper}>
        <div className={cn(classes.primary, primaryTypography)}>{primary}</div>
        <div className={cn(classes.secondary, secondaryTypography)}>{secondary}</div>
      </div>
    </div>
  )
}

type SidebarDropdownProps = {
  className?: string
  logout: (redirect?: boolean) => void
  orientation?: 'top' | 'left'
  collapsed?: boolean
}

const SidebarDropdown: FC<SidebarDropdownProps> = ({
  className,
  logout,
  orientation,
  collapsed,
}) => {
  const classes = useStyles()
  const match = useRouteMatch<{ tenantId: string }>()
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement>()
  const { data: profile } = useProfile()

  const org = profile?.currentMembership?.organization
  const hasOrganization = typeof org !== 'undefined'
  // const hasUser = !!user
  const name = org?.name ?? profile?.name
  // const hasOrgRead = org?.access?.includes('org:read');
  // const hasMemberRead = org?.access?.includes('member:read');
  // const hasTeamRead = org?.access?.includes('team:read');
  // const canCreateOrg = ConfigStore.get('features').has('organizations:create');

  const handleClick = useCallback<MouseEventHandler<HTMLButtonElement>>(
    ({ currentTarget }) => setAnchorEl(anchorEl ? undefined : currentTarget),
    [anchorEl],
  )
  const handleClose = useCallback(() => setAnchorEl(undefined), [])
  const handleLogout = () => logout(true)

  return (
    <Observer>
      {() => (
        <div className={cn(classes.root, className)}>
          <ButtonBase
            className={cn(classes.button, {
              active: !!anchorEl,
            })}
            aria-controls="profile-menu"
            aria-haspopup="true"
            aria-label={`profile menu for ${name}`}
            disableRipple
            onClick={handleClick}
          >
            <Avatar
              className={classes.avatar}
              name={name}
              src={!hasOrganization ? profile?.profilePicture : undefined}
              alt={name}
              color="dark"
              variant="rounded"
            />
            {!collapsed && orientation !== 'top' && (
              <div className={classes.orgAndUserWrapper}>
                <div className={classes.orgOrUsername}>
                  {name}{' '}
                  <ExpandMoreIcon
                    className={cn(classes.twisty, { [classes.twistyExpanded]: anchorEl })}
                  />
                </div>
                <div className={classes.usernameOrEmail}>
                  {hasOrganization ? profile?.name : profile?.email}
                </div>
              </div>
            )}
          </ButtonBase>
          <MuiThemeProvider theme={theme}>
            <Menu
              id="profile-menu"
              classes={{ paper: classes.menu }}
              MenuListProps={{ disablePadding: true, dense: true, className: classes.menuList }}
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              marginThreshold={8}
              anchorOrigin={{ horizontal: 'left', vertical: 42 }}
              getContentAnchorEl={null}
            >
              {hasOrganization && (
                <ListItem className={classes.avatarRowWrapper}>
                  <AvatarRow
                    avatar={
                      <Avatar
                        className={classes.avatar}
                        name={org?.name}
                        alt={org?.name}
                        color="dark"
                        variant="rounded"
                      />
                    }
                    primary={org?.name}
                    secondary={null}
                  />
                </ListItem>
              )}
              <OrganizationList />
              <Divider role="separator" aria-hidden="true" />

              <ListItem className={classes.avatarRowWrapper}>
                <AvatarRow
                  primaryTypography={classes.profileName}
                  avatar={
                    <Avatar
                      className={classes.avatar}
                      name={profile?.name}
                      src={profile?.profilePicture}
                      alt={profile?.name}
                      color="light"
                      variant="circle"
                    />
                  }
                  primary={profile?.name}
                  secondary={profile?.email}
                />
              </ListItem>
              <MenuItem
                component={Link}
                to={`/${match.params.tenantId}/settings/account`}
                onClick={handleClose}
              >
                <ListItemIcon className={classes.menuListItemIcon}>
                  <UserIcon fontSize="large" />
                </ListItemIcon>
                <Trans i18nKey="globalSidebar.orgMenu.userSettings" />
              </MenuItem>

              <MenuItem onClick={handleLogout}>
                <ListItemIcon className={classes.menuListItemIcon}>
                  <LogoutIcon fontSize="large" />
                </ListItemIcon>
                <Trans i18nKey="navigation.logout.title" />
              </MenuItem>
            </Menu>
          </MuiThemeProvider>
        </div>
      )}
    </Observer>
  )
}

SidebarDropdown.propTypes = {
  className: PropTypes.string,
  logout: PropTypes.func.isRequired,
}

const mapStateToProps = (stores: any) => ({
  logout: stores.authStore.logout,
})

export default compose<Omit<SidebarDropdownProps, 'logout'>>(inject(mapStateToProps))(
  SidebarDropdown,
)

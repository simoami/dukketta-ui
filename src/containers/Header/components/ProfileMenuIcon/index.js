/**
 * AppBar
 */
import React, { useState } from 'react'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import cn from 'classnames'
import { makeStyles } from '@material-ui/styles'
import * as PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { FormattedMessage } from 'react-intl'
// Components
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import Button from '@material-ui/core/Button'
import Divider from '@material-ui/core/Divider'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import PersonIcon from '@material-ui/icons/Person'
import AccountCircleIcon from '@material-ui/icons/AccountCircle'
import ExitToAppIcon from '@material-ui/icons/ExitToApp'
// import SettingsIcon from '@material-ui/icons/Settings'
import BusinessIcon from '@material-ui/icons/Business'
import { fade } from '@material-ui/core/styles/colorManipulator'
import ListItem from '@material-ui/core/ListItem'
import ListItemAvatar from '@material-ui/core/ListItemAvatar'
import Avatar from '@material-ui/core/Avatar'
import ListItemText from '@material-ui/core/ListItemText'
import red from '@material-ui/core/colors/red'
import { getSubdomain } from 'core/helpers/common'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    alignItems: 'stretch',
  },
  button: {
    minWidth: 'unset',
    minHeight: 'unset',
    padding: 0,
    borderRadius: 0,
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1 / 2),
    '&.active': {
      backgroundColor: fade(theme.palette.common.black, 0.2),
    },
  },
  avatar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: 3,
    color: theme.palette.text.primary,
    backgroundColor: fade(theme.palette.common.white, 0.1),
  },
  twisty: {
    color: theme.palette.text.primary,
    width: 14,
    height: 14,
    marginLeft: 2,
  },
  profileBlock: {
    outline: 'none',
    padding: theme.spacing(2),
    backgroundColor: fade(theme.palette.common.black, 0.2),
  },
  largeAvatar: {
    '& svg': {
      width: 40,
      height: 40,
    },
    borderRadius: 3,
    color: theme.palette.common.white,
    backgroundColor: theme.palette.secondary.main,
  },
  menu: {
    borderRadius: 0,
    minWidth: 250,
  },
  menuList: {
    padding: 0,
  },
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  email: {
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(13),
    lineHeight: '1.2em',
  },
  badge: {
    backgroundColor: fade(red.A400, 0.6), // '#f44336b8',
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

const ProfileMenuIcon = ({ className, profile, logout }) => {
  const classes = useStyles()
  const [anchorEl, setAnchorEl] = useState(null)
  const handleClick = ({ currentTarget }) => setAnchorEl(currentTarget)
  const handleClose = () => setAnchorEl(null)
  const gotoSwitchAccounts = () => {
    const subdomain = getSubdomain()
    let redirectUrl = `${__CONFIG__.publicUrl.replace(
      '{subdomain}',
      'app'
    )}/select-account`
    if (subdomain !== 'app') {
      const url = window.location.href
      redirectUrl = `${redirectUrl}?previous=${url}`
    }
    window.location.replace(redirectUrl)
  }
  // reset login status
  const handleLogout = () => logout(true)
  const getInitials = () => {
    if (!profile) return '—'

    return [profile.firstName, profile.lastName]
      .map(v => (v ? v[0] : ''))
      .join('')
      .toUpperCase()
  }
  const initials = getInitials()
  const fullName = profile
    ? [profile.firstName, profile.lastName].join(' ')
    : 'Loading'
  const hasMultipleAccounts = !!(profile && profile.memberships.length > 1)

  return (
    <Observer>
      {() => (
        <div className={cn(classes.root, className)}>
          <Button
            className={cn(classes.button, {
              active: !!anchorEl,
            })}
            aria-controls="profile-menu"
            aria-haspopup="true"
            aria-label={`profile menu for ${fullName}`}
            onClick={handleClick}
          >
            <div className={classes.avatar}>{initials}</div>
            <ExpandMoreIcon className={classes.twisty} />
          </Button>
          <Menu
            id="profile-menu"
            classes={{ paper: classes.menu }}
            MenuListProps={{ disablePadding: true, dense: true, className: classes.menuList }}
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            getContentAnchorEl={null}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          >
            <ListItem className={classes.profileBlock}>
              <ListItemAvatar>
                <Avatar className={classes.largeAvatar}>
                  <PersonIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                component="div"
                primary={
                  <div>
                    <div>{fullName}</div>
                    <div className={classes.email}>
                      {profile && profile.email}
                    </div>
                  </div>
                }
              />
            </ListItem>
            <Divider role="separator" aria-hidden="true" />
            <MenuItem component={Link} to="/account" onClick={handleClose}>
              <AccountCircleIcon className={classes.leftIcon} />
              <FormattedMessage id="navigation.profile.title" />
              {profile && !profile.emailVerified && (
                <div className={classes.badge}>Unverified</div>
              )}
            </MenuItem>
            {/* <MenuItem
              component={Link}
              to="/account/settings"
              onClick={handleClose}
            >
              <SettingsIcon className={classes.leftIcon} />
              <FormattedMessage id="navigation.settings.title" />
            </MenuItem>
            <Divider role="separator" aria-hidden="true" /> */}
            {hasMultipleAccounts && (
              <MenuItem onClick={gotoSwitchAccounts}>
                <BusinessIcon className={classes.leftIcon} />
                <FormattedMessage id="navigation.switchAccount.title" />
              </MenuItem>
            )}
            <Divider role="separator" aria-hidden="true" />
            <MenuItem onClick={handleLogout}>
              <ExitToAppIcon className={classes.leftIcon} />
              <FormattedMessage id="navigation.logout.title" />
            </MenuItem>
          </Menu>
        </div>
      )}
    </Observer>
  )
}

ProfileMenuIcon.propTypes = {
  profile: PropTypes.object,
  className: PropTypes.string,
  logout: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  logout: stores.authStore.logout,
  profile: stores.userStore.profile,
})

export default compose(inject(mapStateToProps))(ProfileMenuIcon)

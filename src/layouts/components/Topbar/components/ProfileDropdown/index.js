import React, { useState, useCallback } from 'react'
import { inject, Observer } from 'mobx-react'
import { compose } from 'recompose'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core/styles'
import * as PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import Menu from '@material-ui/core/Menu'
import MenuItem from '@material-ui/core/MenuItem'
import Button from '@material-ui/core/Button'
import Divider from '@material-ui/core/Divider'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import AccountCircleIcon from '@material-ui/icons/AccountCircle'
import ExitToAppIcon from '@material-ui/icons/ExitToApp'
// import SettingsIcon from '@material-ui/icons/Settings'
import { fade } from '@material-ui/core/styles/colorManipulator'
import ListItem from '@material-ui/core/ListItem'
import Avatar from 'components/Avatar'
import red from '@material-ui/core/colors/red'
import { Trans } from 'react-i18next'
import { ListItemIcon } from '@material-ui/core'
import OrganizationList from './OrganizationList'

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
    color: theme.palette.common.white,
    backgroundColor: fade(theme.palette.common.white, 0.1),
  },
  twisty: {
    color: theme.palette.common.white,
    width: 14,
    height: 14,
    marginLeft: 2,
    transition: theme.transitions.create('transform', {
      easing: theme.transitions.easing.cinematic,
      duration: theme.transitions.duration.short,
    }),
  },
  twistyExpanded: {
    transform: 'rotate(180deg)',
  },
  profileBlock: {
    outline: 'none',
    padding: theme.spacing(2),
    backgroundColor: fade(theme.palette.common.black, 0.2),
  },
  orgBlock: {
    outline: 'none',
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(2),
    // backgroundColor: fade(theme.palette.common.black, 0.2),
  },
  logoutButton: {
    padding: theme.spacing(1),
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

const ProfileDropdown = ({ className, profile, logout }) => {
  const classes = useStyles()
  const [anchorEl, setAnchorEl] = useState(null)
  const handleClick = useCallback(({ currentTarget }) => setAnchorEl(anchorEl ? null : currentTarget), [anchorEl])
  const handleClose = useCallback(() => setAnchorEl(null), [])
  // reset login status
  const handleLogout = () => logout(true)
  const name = profile
    ? profile.name
    : '—'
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
            aria-label={`profile menu for ${name}`}
            onClick={handleClick}
          >
            <Avatar className={classes.avatar} name={name} src={profile && profile.profilePicture} alt={name} color="default" />
            <ExpandMoreIcon className={cn(classes.twisty, { [classes.twistyExpanded]: anchorEl })} />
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
            <OrganizationList />
            <Divider role="separator" aria-hidden="true" />
            <MenuItem component={Link} to="/account/profile" onClick={handleClose}>
              <ListItemIcon>
                <AccountCircleIcon />
              </ListItemIcon>
              <Trans i18nKey="navigation.profile.title" />
              {profile && !profile.emailVerified && (
                <div className={classes.badge}>Unverified</div>
              )}
            </MenuItem>

            <ListItem className={classes.logoutButton}>
              <Button variant="contained" color="secondary" size="small" fullWidth startIcon={<ExitToAppIcon />} onClick={handleLogout}>
                <Trans i18nKey="navigation.logout.title" />
              </Button>
            </ListItem>
          </Menu>
        </div>
      )}
    </Observer>
  )
}

ProfileDropdown.propTypes = {
  profile: PropTypes.object,
  className: PropTypes.string,
  logout: PropTypes.func.isRequired,
}

const mapStateToProps = stores => ({
  logout: stores.authStore.logout,
  profile: stores.userStore.profile,
})

export default compose(inject(mapStateToProps))(ProfileDropdown)

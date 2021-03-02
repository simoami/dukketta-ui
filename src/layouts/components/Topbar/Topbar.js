import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { AppBar, Toolbar, MuiThemeProvider, IconButton } from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'
import Logo from 'components/Logo'
import PageNavigation from 'layouts/components/Topbar/components/PageNavigation'
import ProfileDropdown from 'layouts/components/Topbar/components/ProfileDropdown'
import cn from 'classnames'
import { darkTheme } from '../DarkTheme'

const useStyles = makeStyles(theme => ({
  root: {
    zIndex: theme.zIndex.drawer + 101,
  },
  menuButton: {
    marginLeft: 0,
    marginRight: 0,
    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },
  logoWrapper: {
    display: 'flex',
    width: theme.standards.drawerWidth,
    [theme.breakpoints.down('sm')]: {
      flex: 1,
    },
  },
  logo: {
    display: 'flex',
    justifyContent: 'center',
    [theme.breakpoints.down('sm')]: {
      flex: 1,
    },
  },
  navigation: {
    flex: 1,
    [theme.breakpoints.down('sm')]: {
      display: 'none',
    },
  },
  topRightBar: {
    marginRight: theme.spacing(2),
    [theme.breakpoints.down('sm')]: {
      opacity: 0,
      pointerEvents: 'none',
    },
  },

}))

const Topbar = ({ className, onToggleSidebar, ...rest }) => {
  const classes = useStyles()

  return (
    <AppBar
      classes={{ root: cn(classes.root, className) }}
      elevation={1}
      position="fixed"
      color="inherit"
      {...rest}
    >
      <MuiThemeProvider theme={darkTheme}>
        <Toolbar
          style={{ alignItems: 'stretch' }}
          disableGutters
          variant="dense"
        >
          <div className={classes.logoWrapper}>
            <IconButton
              className={classes.menuButton}
              color="inherit"
              aria-label="Menu"
              onClick={onToggleSidebar}
            >
              <MenuIcon />
            </IconButton>
            <Logo dark className={classes.logo} />
          </div>
          <PageNavigation className={classes.navigation} />
          <ProfileDropdown className={classes.topRightBar} />
        </Toolbar>
      </MuiThemeProvider>
    </AppBar>
  )
}

Topbar.propTypes = {
  className: PropTypes.string,
  onToggleSidebar: PropTypes.func,
}

export default Topbar

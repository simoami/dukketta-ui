import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles, fade, darken } from '@material-ui/core/styles'
import { AppBar, Toolbar, MuiThemeProvider, IconButton, createMuiTheme } from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'
import Logo from 'components/Logo'
import PageNavigation from 'layouts/components/Topbar/components/PageNavigation'
import ProfileDropdown from 'layouts/components/Topbar/components/ProfileDropdown'
import { blueGrey } from '@material-ui/core/colors'
import cn from 'classnames'

const baseTextColor = blueGrey[200] // emphasize(baseBGColor, 0.75);
const defaultFontFamily = '"Rubik", "Helvetica", "Arial", sans-serif'

const darkTheme = theme =>
  createMuiTheme({
    palette: {
      type: 'dark',
      // background: { paper: baseBGColor, default: baseBGColor },
      primary: {
        main: '#263d48', // blue[500]
      },
      secondary: theme.palette.secondary,
      action: {
        disabled: fade(baseTextColor, 0.3),
        hover: darken(theme.standards.colors.gray[1000], 0.3),
      },
      text: {
        primary: baseTextColor,
        secondary: fade(baseTextColor, 0.6),
      },
    },
    typography: {
      fontFamily: defaultFontFamily,
      useNextVariants: true,
    },
    overrides: {
      MuiAppBar: {
        root: {
          // background: baseBGColor,
          // color: baseTextColor,
          // height: 50
        },
      },
      MuiToolbar: {
        root: {
          background: '#263d48', // theme.standards.colors.gray[1000],
          color: baseTextColor,
        },
      },
      MuiPaper: {
        root: {
          backgroundColor: '#263d48', // theme.standards.colors.gray[1000],
        },
      },
      MuiMenuItem: {
        root: {
          paddingTop: 8,
          paddingBottom: 8,
          fontSize: 'inherit',
          // fontWeight: 300
        },
      },
      MuiButton: {
        root: { fontWeight: 400 },
      },
      MuiListItemText: {
        inset: {
          paddingLeft: 36,
        },
      },
      MuiListItemIcon: {
        root: {
          minWidth: 36,
        },
      },
    },
  })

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

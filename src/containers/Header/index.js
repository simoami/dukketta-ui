import React from 'react';
import PropTypes from 'prop-types';
import { inject, observer } from 'mobx-react';
import { NavLink, matchPath } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import { createMuiTheme, MuiThemeProvider } from '@material-ui/core/styles';
import { fade, darken } from '@material-ui/core/styles/colorManipulator';
import { withStyles } from '@material-ui/core/styles';
import blueGrey from '@material-ui/core/colors/blueGrey';
import blue from '@material-ui/core/colors/blue';

// Components
import Toolbar from '@material-ui/core/Toolbar';
import AppBar from '@material-ui/core/AppBar';
import IconButton from '@material-ui/core/IconButton';
import MenuIcon from '@material-ui/icons/Menu';
import Hidden from '@material-ui/core/Hidden';
import Logo from 'components/Logo';
import Drawer from 'components/Drawer';
import DrawerSection from 'components/Drawer/DrawerSection';
import ProfileMenuIcon from './components/ProfileMenuIcon';
import PageNavigation from './components/PageNavigation';
import DrawerRow from 'components/Drawer/DrawerRow';

const baseTextColor = blueGrey[200]; //emphasize(baseBGColor, 0.75);

const darkTheme = theme =>
  createMuiTheme({
    palette: {
      type: 'dark',
      // background: { paper: baseBGColor, default: baseBGColor },
      primary: { main: blue[500] },
      secondary: theme.palette.secondary,
      action: {
        disabled: fade(baseTextColor, 0.3),
        hover: darken(theme.standards.colors.gray[1000], 0.3)
      },
      text: {
        primary: baseTextColor,
        secondary: fade(baseTextColor, 0.6)
      }
    },
    typography: {
      useNextVariants: true
    },
    overrides: {
      MuiAppBar: {
        root: {
          // background: baseBGColor,
          // color: baseTextColor,
          // height: 50
        }
      },
      MuiToolbar: {
        root: {
          background: theme.standards.colors.gray[1000],
          color: baseTextColor
        }
      },
      MuiPaper: {
        root: {
          backgroundColor: theme.standards.colors.gray[1000]
        }
      },
      MuiMenuItem: {
        root: {
          paddingTop: 8,
          paddingBottom: 8,
          fontSize: 'inherit'
          //fontWeight: 300
        }
      },
      MuiButton: {
        root: { fontWeight: 400 }
      }
    }
  });

const styles = theme => ({
  menuButton: {
    marginLeft: 0,
    marginRight: 0,
    [theme.breakpoints.up('md')]: {
      display: 'none'
    }
  },
  logoWrapper: {
    display: 'flex',
    width: theme.standards.drawerWidth,
    [theme.breakpoints.down('sm')]: {
      flex: 1
    }
  },
  logo: {
    display: 'flex',
    justifyContent: 'center',
    [theme.breakpoints.down('sm')]: {
      flex: 1
    }
  },
  navigation: {
    flex: 1,
    [theme.breakpoints.down('sm')]: {
      display: 'none'
    }
  },
  topRightBar: {
    marginRight: theme.spacing(2),
    [theme.breakpoints.down('sm')]: {
      opacity: 0,
      pointerEvents: 'none'
    }
  },
  drawerPaper: {
    [theme.breakpoints.up('md')]: {
      position: 'relative'
    }
  },
  hiddenHeightFix: {
    '& > *': {
      height: '100%'
    }
  }
});

const AdapterNavLink = React.forwardRef((props, ref) => (
  <NavLink innerRef={ref} {...props} />
));
AdapterNavLink.displayName = 'AdapterNavLink';

@inject('viewStore')
class DrawerNavigationSection extends React.PureComponent {
  onClick = () => {
    this.props.viewStore.toggleMobileDrawer();
  };

  isProjectsTabActive = (match, location) => {
    const isEntity = matchPath(location.pathname, {
      path: '/entities/:id',
      exact: false,
      strict: false
    });
    const isFlow = matchPath(location.pathname, {
      path: '/flows/:id',
      exact: false,
      strict: false
    });
    return !!(match || isEntity || isFlow);
  };

  render() {
    return (
      <DrawerSection title="Navigation" disableGutters>
        <DrawerRow
          primary={<FormattedMessage id="navigation.dashboard" />}
          button
          component={AdapterNavLink}
          to="/dashboard"
          onClick={this.onClick}
        />
        <DrawerRow
          primary={<FormattedMessage id="navigation.projects" />}
          button
          component={AdapterNavLink}
          isActive={this.isProjectsTabActive}
          to="/projects"
          onClick={this.onClick}
        />
        <DrawerRow
          primary={<FormattedMessage id="navigation.reports" />}
          button
          component={AdapterNavLink}
          to="/reports"
          onClick={this.onClick}
        />
      </DrawerSection>
    );
  }
}

@inject('viewStore', 'authStore')
class DrawerMoreSection extends React.PureComponent {
  onClick = () => {
    this.props.viewStore.toggleMobileDrawer();
  };

  onLogout = () => {
    // reset login status
    this.props.viewStore.toggleMobileDrawer();
    this.props.authStore.logout(true);
  };

  render() {
    return (
      <DrawerSection title="More" disableGutters>
        <DrawerRow
          primary={<FormattedMessage id="account.navigation.title" />}
          button
          component={AdapterNavLink}
          to="/account"
          onClick={this.onClick}
        />
        <DrawerRow
          primary={<FormattedMessage id="account.navigation.logout" />}
          button
          onClick={this.onLogout}
        />
      </DrawerSection>
    );
  }
}

@inject('viewStore')
@observer
class Header extends React.Component {
  onMenuClick = () => {
    this.props.viewStore.toggleMobileDrawer();
  };

  render() {
    const {
      className,
      classes,
      position,
      children,
      sidebar,
      noDrawer,
      viewStore,
      ...rest
    } = this.props;

    return (
      <React.Fragment>
        <AppBar
          classes={{ root: className }}
          elevation={1}
          position={position}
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
                  onClick={this.onMenuClick}
                >
                  <MenuIcon />
                </IconButton>
                <Logo className={classes.logo} />
              </div>
              <PageNavigation className={classes.navigation} />
              <ProfileMenuIcon className={classes.topRightBar} />
            </Toolbar>
          </MuiThemeProvider>
          {children}
        </AppBar>
        <Hidden mdUp implementation="css" className={classes.hiddenHeightFix}>
          <Drawer
            variant="temporary"
            open={viewStore.isMobileDrawerOpen}
            onClose={viewStore.toggleMobileDrawer}
            classes={{
              drawerPaper: classes.drawerPaper
            }}
            ModalProps={{
              keepMounted: true // Better open performance on mobile.
            }}
          >
            <DrawerNavigationSection />
            {sidebar}
            <DrawerMoreSection />
          </Drawer>
        </Hidden>

        {!noDrawer && (
          <Hidden
            smDown
            implementation="css"
            className={classes.hiddenHeightFix}
          >
            <Drawer
              variant="permanent"
              classes={{
                drawerPaper: classes.drawerPaper
              }}
            >
              {sidebar}
            </Drawer>
          </Hidden>
        )}
      </React.Fragment>
    );
  }
}

Header.propTypes = {
  classes: PropTypes.object.isRequired,
  sidebar: PropTypes.element,
  noDrawer: PropTypes.bool
};
export default withStyles(styles)(Header);

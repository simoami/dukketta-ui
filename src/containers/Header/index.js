import React                      from 'react';
import PropTypes                  from 'prop-types';
import { createMuiTheme, MuiThemeProvider } from '@material-ui/core/styles';
import { fade, darken }           from '@material-ui/core/styles/colorManipulator';
import { withStyles }             from '@material-ui/core/styles';
import { inject, observer }       from 'mobx-react';
import blueGrey                   from '@material-ui/core/colors/blueGrey';
import blue                       from '@material-ui/core/colors/blue';
import pink                       from '@material-ui/core/colors/pink';

// Components
import Toolbar                    from '@material-ui/core/Toolbar';
import AppBar                     from '@material-ui/core/AppBar';
import Logo                       from 'components/Logo';
import TopRightBar                from './components/TopRightBar';
import PageNavigation             from './components/PageNavigation';
import IconButton                 from '@material-ui/core/IconButton';
import MenuIcon                   from '@material-ui/icons/Menu';
import Drawer, { DrawerSection }  from 'components/Drawer';
import Hidden                     from '@material-ui/core/Hidden';
import List                       from '@material-ui/core/List';
import ListItem                   from '@material-ui/core/ListItem';
import ListItemText               from '@material-ui/core/ListItemText';
import { NavLink }                from 'react-router-dom';

const baseTextColor = blueGrey[200]; //emphasize(baseBGColor, 0.75);

const darkTheme = theme => createMuiTheme({
  palette: {
    type: 'dark',
    // background: { paper: baseBGColor, default: baseBGColor },
    primary: { main: blue[500] },
    secondary: { main: pink[500] },
    action: {
      disabled: fade(baseTextColor, 0.3),
      hover: darken(theme.standards.colors.gray[1000], 0.3)
    },
    text: {
      primary: baseTextColor
    }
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
        color: baseTextColor,
        height: theme.mixins.toolbar.minHeight,
        minHeight: theme.mixins.toolbar.minHeight,
        [theme.breakpoints.up('sm')]: {
          minHeight: theme.mixins.toolbar.minHeight
        }
      }
    },
    MuiPaper: {
      root: {
        backgroundColor: theme.standards.colors.gray[1000]
      }
    },
    MuiMenuItem: {
      root: { paddingTop: 8, paddingBottom: 8, fontWeight: 300 }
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
    marginRight: theme.spacing.unit * 2,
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
  listItem: {
    fontWeight: theme.typography.fontWeightRegular,
    '&.active': {
      background: theme.palette.primary.main,
      color: theme.palette.common.white
    }
  }
});

@inject('viewStore')
class NavigationSection extends React.PureComponent {

  onClick = () => {
    this.props.viewStore.toggleMobileDrawer();
  };

  render() {
    const { classes } = this.props;

    return (
      <DrawerSection title="Navigation">
        <List disablePadding>
          <ListItem
            button
            dense
            className={classes.listItem}
            classes={{
              button: classes.assembly,
              gutters: classes.assemblyGutters
            }}
            component={NavLink}
            to="/projects"
            onClick={this.onClick}
          >
            <ListItemText
              disableTypography
              className={`label-primary ${classes.secondary}`}
              primary="PROJECTS"
            />
          </ListItem>
          <ListItem
            button
            dense
            className={classes.listItem}
            classes={{
              button: classes.assembly,
              gutters: classes.assemblyGutters
            }}
            component={NavLink}
            to="/reports"
            onClick={this.onClick}
          >
            <ListItemText
              disableTypography
              className={classes.primary}
              primary="REPORTS"
            />
          </ListItem>
        </List>
      </DrawerSection>
    );
  }
}

const DrawerNavigationSection = withStyles(styles)(NavigationSection);

@inject('viewStore', 'authStore')
class MoreSection extends React.PureComponent {

  onClick = () => {
    this.props.viewStore.toggleMobileDrawer();
  };

  onLogout = () => {
    // reset login status
    this.props.viewStore.toggleMobileDrawer();
    this.props.authStore.logout();
  };


  render() {
    const { classes } = this.props;

    return (
      <DrawerSection title="More">
        <List disablePadding>
          <ListItem
            button
            dense
            className={classes.listItem}
            classes={{
              button: classes.assembly,
              gutters: classes.assemblyGutters
            }}
            component={NavLink}
            to="/account"
            onClick={this.onClick}
          >
            <ListItemText
              disableTypography
              className={`label-primary ${classes.secondary}`}
              primary="My Account"
            />
          </ListItem>
          <ListItem
            button
            dense
            className={classes.listItem}
            classes={{
              button: classes.assembly,
              gutters: classes.assemblyGutters
            }}
            component={NavLink}
            to="/settings"
            onClick={this.onClick}
          >
            <ListItemText
              disableTypography
              className={classes.primary}
              primary="Settings"
            />
          </ListItem>
          <ListItem
            button
            dense
            className={classes.listItem}
            classes={{
              button: classes.assembly,
              gutters: classes.assemblyGutters
            }}
            onClick={this.onLogout}
          >
            <ListItemText
              disableTypography
              className={classes.primary}
              primary="Logout"
            />
          </ListItem>
        </List>
      </DrawerSection>
    );
  }
}

const DrawerMoreSection = withStyles(styles)(MoreSection);


@inject('viewStore') @observer
class Header extends React.Component {

  onMenuClick = () => {
    this.props.viewStore.toggleMobileDrawer();
  };

  render() {

    const {className, classes, position, children, drawerContent, noDrawer, viewStore, ...rest} = this.props;

    return (
      <React.Fragment>
      <AppBar classes={{root: className}} elevation={1} position={position} color="inherit" {...rest}>
        <MuiThemeProvider theme={darkTheme}>
          <Toolbar style={{alignItems: 'stretch'}} disableGutters>
            <div className={classes.logoWrapper}>
              <IconButton
                className={classes.menuButton}
                color="inherit"
                aria-label="Menu"
                onClick={this.onMenuClick}
              >
                <MenuIcon/>
              </IconButton>
              <Logo className={classes.logo}/>
            </div>
            <PageNavigation className={classes.navigation}/>
            <TopRightBar className={classes.topRightBar}/>
          </Toolbar>
        </MuiThemeProvider>
        {children}
      </AppBar>
      <Hidden mdUp implementation="css">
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
          {drawerContent}
          <DrawerMoreSection />
        </Drawer>
      </Hidden>

        {!noDrawer &&
        <Hidden smDown implementation="css">
          <Drawer
            open
            variant="permanent"
            classes={{
              drawerPaper: classes.drawerPaper
            }}
          >
            {drawerContent}
          </Drawer>
        </Hidden>
        }
    </React.Fragment>);
  }
}

Header.propTypes = {
  classes: PropTypes.object.isRequired,
  drawerContent: PropTypes.element,
  noDrawer: PropTypes.bool
};
export default withStyles(styles)(Header);

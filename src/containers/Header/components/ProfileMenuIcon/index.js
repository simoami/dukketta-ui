/**
 * AppBar
 */
import React, { Component }   from 'react';
import { inject }             from 'mobx-react';
import classNames             from 'classnames';
import { withStyles }         from '@material-ui/core/styles';
import * as PropTypes         from 'prop-types';
import { Link }               from 'react-router-dom';
import { FormattedMessage }   from 'react-intl';

// Components
import Menu                   from '@material-ui/core/Menu';
import MenuItem               from '@material-ui/core/MenuItem';
import Button                 from '@material-ui/core/Button';
import Divider                from '@material-ui/core/Divider';
import ExpandMoreIcon         from '@material-ui/icons/ExpandMore';
import PersonIcon             from '@material-ui/icons/Person';
import AccountCircleIcon      from '@material-ui/icons/AccountCircle';
import ExitToAppIcon          from '@material-ui/icons/ExitToApp';
import SettingsIcon           from '@material-ui/icons/Settings';
import { fade }               from '@material-ui/core/styles/colorManipulator';
import ListItem               from '@material-ui/core/ListItem';
import ListItemIcon           from '@material-ui/core/ListItemIcon';
import ListItemText           from '@material-ui/core/ListItemText';
import red                    from '@material-ui/core/colors/red';

const styles = theme => ({
  root: {
    display: 'flex',
    alignItems: 'stretch'
  },
  button: {
    minWidth: 'unset',
    minHeight: 'unset',
    padding: 0,
    borderRadius: 0,
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit / 2,
    '&.active': {
      backgroundColor: fade(theme.palette.common.black, 0.2)
    }
  },
  avatar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: 3,
    color: theme.palette.text.primary,
    backgroundColor: fade(theme.palette.common.white, 0.1)
  },
  twisty: {
    color: theme.palette.text.primary,
    width: 14,
    height: 14,
    marginLeft: 2
  },
  profileBlock: {
    outline: 'none',
    padding: theme.spacing.unit * 2,
    backgroundColor: fade(theme.palette.common.black, 0.2)
  },
  largeAvatar: {
    '& svg': {
      width: 48,
      height: 48
    },
    marginRight: 0,
    borderRadius: 3,
    color: theme.palette.common.white,
    backgroundColor: theme.palette.secondary.main
  },
  menu: {
    borderRadius: 0,
    minWidth: 250
  },
  menuList: {
    padding: 0
  },
  leftIcon: {
    marginRight: theme.spacing.unit * 2,
    width: 16,
    height: 16
  },
  email: {
    color: theme.palette.text.secondary,
    fontSize: theme.typography.pxToRem(13),
    lineHeight: '1.2em'
  },
  badge: {
    backgroundColor: fade(red['A400'], 0.6), //'#f44336b8',
    fontSize: theme.typography.pxToRem(8),
    color: theme.palette.common.white,
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit,
    borderRadius: 12,
    display: 'inline-block',
    lineHeight: '1.8em',
    textTransform: 'uppercase',
    fontWeight: '500',
    letterSpacing: '1px',
    position: 'absolute',
    right: theme.spacing.unit * 2,
    boxSizing: 'border-box'
  }
});

const mapStateToProps = stores => ({
  logout: stores.authStore.logout,
  profile: stores.userStore.profile
});
@inject(mapStateToProps)
class ProfileMenuIcon extends Component {

  state = {
    anchorEl: null
  };

  handleClick = event => {
    this.setState({ anchorEl: event.currentTarget });
  };

  handleClose = () => {
    this.setState({ anchorEl: null });
  };

  handleLogout = () => {
    // reset login status
    this.props.logout();
  };

  getInitials() {
    const { profile } = this.props;
    if (!profile) {
      return '—';
    }
    return [profile.firstName, profile.lastName].map(v => v ? v[0] : '').join('').toUpperCase();
  }

  render() {

    const { classes, profile } = this.props;
    const { anchorEl } = this.state;
    const initials = this.getInitials();
    const fullName = profile ? [profile.firstName, profile.lastName].join(' ') : 'Loading';

    return (
      <div className={classNames(classes.root, this.props.className)}>
        <Menu
          MenuListProps={{ disablePadding: true, dense: true }}
          classes={{ paper: classes.menu}}
          MenuListProps={{ className: classes.menuList }}
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          disableAutoFocusItem={true}
          onClose={this.handleClose}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          getContentAnchorEl={null}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        >
          <ListItem className={classes.profileBlock}>
            <ListItemIcon className={classes.largeAvatar}>
              <PersonIcon />
            </ListItemIcon>
            <ListItemText component="div" primary={<div>
              <div>{fullName}</div>
              <div className={classes.email}>{profile && profile.email}</div>
            </div>} />
          </ListItem>
          <Divider/>
          <MenuItem component={Link} to="/account" onClick={this.handleClose}><AccountCircleIcon className={classes.leftIcon}/>
            <FormattedMessage id="account.navigation.profile" />
            { profile && !profile.emailVerified && <div className={classes.badge}>Unverified</div> }
          </MenuItem>
          <MenuItem component={Link} to="/account/settings" onClick={this.handleClose}><SettingsIcon className={classes.leftIcon}/>
            <FormattedMessage id="account.navigation.settings" />
          </MenuItem>
          <Divider/>
          <MenuItem onClick={this.handleLogout}><ExitToAppIcon className={classes.leftIcon}/>
            <FormattedMessage id="account.navigation.logout" />
          </MenuItem>
        </Menu>

        <Button
          className={classNames(classes.button, {
            active: !!anchorEl
          })}
          aria-owns={open ? 'menu-appbar' : null}
          aria-haspopup="true"
          onClick={this.handleClick}
        >
          <div className={classes.avatar}>
            {initials}
          </div>
          <ExpandMoreIcon className={classes.twisty} />
        </Button>
      </div>
    );
  }
}

ProfileMenuIcon.propTypes = {
  classes: PropTypes.object.isRequired,
  profile: PropTypes.object
};

export default withStyles(styles)(ProfileMenuIcon);

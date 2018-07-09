/**
 * AppBar
 */
import React, { Component }   from 'react';
import { inject }       from 'mobx-react';

// Components
import Menu                   from '@material-ui/core/Menu';
import MenuItem               from '@material-ui/core/MenuItem';
import IconButton             from '@material-ui/core/IconButton';
import Divider                from '@material-ui/core/Divider';
import AccountCircle          from '@material-ui/icons/AccountCircle';

const mapStateToProps = stores => ({
  logout: stores.authStore.logout
});

@inject(mapStateToProps)
class TopRightBar extends Component {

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

  render() {
    const { anchorEl } = this.state;
    return (
      <div className={this.props.className}>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={this.handleClose}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          getContentAnchorEl={null}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        >
          <MenuItem onClick={this.handleClose}>My Account</MenuItem>
          <MenuItem onClick={this.handleClose}>Settings</MenuItem>
          <Divider/>
          <MenuItem onClick={this.handleLogout}>Logout</MenuItem>
        </Menu>

        <IconButton
          aria-owns={open ? 'menu-appbar' : null}
          aria-haspopup="true"
          onClick={this.handleClick}
          color="inherit"
        >
          <AccountCircle />
        </IconButton>
      </div>
    );
  }
}

export default TopRightBar;

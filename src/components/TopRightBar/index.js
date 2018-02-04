/**
 * AppBar
 */

import React                  from 'react';
import { connect }            from 'react-redux';
import { userActions }        from 'core/actions';

// Components
import Menu, { MenuItem }     from 'material-ui/Menu';
import IconButton             from 'material-ui/IconButton';
import Divider                from 'material-ui/Divider';
import AccountCircle          from 'material-ui-icons/AccountCircle';

/* component styles */
import { styles } from './styles.scss';

class TopRightBar extends React.Component {

  state = {
    anchorEl: null
  };

  handleClick(event) {
    this.setState({ anchorEl: event.currentTarget });
  }

  handleClose() {
    this.setState({ anchorEl: null });
  }

  handleLogout() {
    // reset login status
    this.props.dispatch(userActions.logout());
  }

  render() {
    const { anchorEl } = this.state;

    return (
      <div className={styles}>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={this.handleClose.bind(this)}
          anchorEl={this.state.anchorEl}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          getContentAnchorEl={null}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        >
          <MenuItem onClick={this.handleClose.bind(this)}>Profile</MenuItem>
          <MenuItem onClick={this.handleClose.bind(this)}>My account</MenuItem>
          <Divider/>
          <MenuItem onClick={this.handleLogout.bind(this)}>Logout</MenuItem>
        </Menu>

        <IconButton
          aria-owns={open ? 'menu-appbar' : null}
          aria-haspopup="true"
          onClick={this.handleClick.bind(this)}
          color="inherit"
        >
          <AccountCircle />
        </IconButton>
      </div>
    );
  }
}

export default connect(null)(TopRightBar);

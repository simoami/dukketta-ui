import React from 'react';
import { inject, observer } from 'mobx-react';
import Snackbar from '@material-ui/core/Snackbar';
import { withStyles } from '@material-ui/core/styles';

import NotificationContent from './NotificationContent';

const styles = theme => ({
  snackbar: {
    // margin: 20 + theme.spacing(1)
  },
  snackbarContent: {
    fontWeight: theme.typography.fontWeightRegular
  }
});

const mapProps = stores => ({
  notificationStore: stores.notificationStore,
  messageInfo: stores.notificationStore.messageInfo,
  duration: stores.notificationStore.duration
});

@inject(mapProps)
@observer
class Notifications extends React.Component {
  state = {
    open: false,
    messageInfo: {}
  };

  queue = [];

  componentWillReceiveProps(props) {
    if (props.messageInfo && props.messageInfo.message) {
      this.showMessage(props.messageInfo);
    }
  }

  showMessage = params => {
    const messageInfo = {
      ...params,
      key: new Date().getTime()
    };
    this.queue.push(messageInfo);
    if (this.state.open) {
      // immediately begin dismissing current message
      // to start showing new one
      this.setState({ open: false });
    } else {
      this.processQueue();
    }
  };

  processQueue = () => {
    if (this.queue.length) {
      const messageInfo = this.queue.shift();
      this.setState({ messageInfo, open: true });
    }
  };

  onClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    this.setState({ open: false });
  };

  onExited = () => {
    this.processQueue();
  };

  render() {
    /* eslint-disable no-unused-vars */
    const {
      classes,
      notificationStore,
      messageInfo,
      duration,
      ...otherProps
    } = this.props;
    const {
      messageInfo: { message, type, key },
      open
    } = this.state;
    return (
      <Snackbar
        key={key}
        open={open}
        autoHideDuration={duration || 2000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        onClose={this.onClose}
        onExited={this.onExited}
        className={classes.snackbar}
        {...otherProps}
      >
        <NotificationContent
          className={classes.snackbarContent}
          onClose={this.onClose}
          variant={type}
          message={message}
        />
      </Snackbar>
    );
  }
}

export default withStyles(styles)(Notifications);

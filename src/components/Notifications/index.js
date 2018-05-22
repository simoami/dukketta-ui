import React from 'react';
import { inject, observer } from 'mobx-react';
import Snackbar from '@material-ui/core/Snackbar';
import { withStyles } from '@material-ui/core/styles';

const styles = theme => ({
  snackbar: {
    // margin: 20 + theme.spacing.unit
  },
  info: {
    background: theme.palette.info ? theme.palette.info.main : ''
  },
  success: {
    background: theme.palette.success ? theme.palette.success.dark : ''
  },
  warning: {
    background: theme.palette.warning ? theme.palette.warning.main : '',
    color: theme.palette.warning ? theme.palette.getContrastText(theme.palette.warning.main) : ''
  },
  error: {
    background: theme.palette.error.main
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
    const { classes, notificationStore, messageInfo, duration, ...otherProps } = this.props;
    const { messageInfo: { message, type, key }, open } = this.state;
    return (
      <Snackbar
        key={key}
        open={open}
        message={message}
        autoHideDuration={duration || 2000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        onClose={ this.onClose }
        onExited={ this.onExited }
        ContentProps={{ className: classes[type] }}
        className={ classes.snackbar }
        {...otherProps}
      />
    );
  }
}

export default withStyles(styles)(Notifications);

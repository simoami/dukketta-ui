import React from 'react';
import { inject, observer } from 'mobx-react';
import Snackbar from 'material-ui/Snackbar';
import { withStyles } from 'material-ui/styles';
import history from 'core/helpers/history';

const styles = theme => ({
  snackbar: {
    // margin: 20 + theme.spacing.unit
  },
  info: {
    background: theme.palette.info.main
  },
  success: {
    background: theme.palette.success.dark
  },
  warning: {
    background: theme.palette.warning.main,
    color: theme.palette.getContrastText(theme.palette.warning.main)
  },
  error: {
    background: theme.palette.error.main
  }
});

const mapProps = stores => ({
  notificationStore: stores.notificationStore,
  messageInfo: stores.notificationStore.messageInfo,
  show: stores.notificationStore.show,
  duration: stores.notificationStore.duration
});

@inject(mapProps)
@observer
class Notifications extends React.Component {

  // show = false;
  // queueAction = 'hide';
  // queue = [];

  constructor(props) {
    super(props);
    // clear alert on location change
    history.listen( () => props.notificationStore.clear() );
  }

  // checkUpdate() {
  //   const { show, message, type, duration } = this.props.notificationStore;
  //   if (show && !this.queueAction) {
  //     this.queue.push({ message, type, duration });
  //   }
  //   if (this.queueAction === 'show') {
  //     this.show = true;
  //   } else if (this.queueAction === 'hide') {
  //     this.show = false;
  //   } else {
  //     //this.show = !(this.show && show);
  //   }
  //   this.queueAction = null;
  // }

  onClose = (event, reason) => {

    if (reason === 'clickaway') {
      return;
    }
    // this.queueAction = 'hide';
    // this.forceUpdate();

    this.props.notificationStore.clear();

  };

  onExited = () => {

    // this.queue.shift();
    // if (this.queue.length > 0) {
    //   this.queueAction = 'show';
    //   this.forceUpdate();
    // }
  };

  render() {

    //this.checkUpdate();
    /* eslint-disable no-unused-vars */
    const { classes, notificationStore, messageInfo, show, duration, ...otherProps } = this.props;
    const key = new Date().getTime();
    // const { message, type, duration } = (this.queue[0] || {});
    return (
      <Snackbar
        key={key}
        open={show}
        message={messageInfo && messageInfo.message}
        autoHideDuration={duration || 2000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        onClose={ this.onClose }
        onExited={ this.onExited }
        SnackbarContentProps={{ className: messageInfo && classes[messageInfo.type] }}
        className={ classes.snackbar }
        {...otherProps}
      />
    );
  }
}

export default withStyles(styles)(Notifications);

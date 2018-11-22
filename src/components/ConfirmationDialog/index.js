import React from 'react';
import Button from '@material-ui/core/Button';
import Dialog                           from '@material-ui/core/Dialog'
import DialogContent                    from '@material-ui/core/DialogContent';
import DialogContentText                from '@material-ui/core/DialogContentText';
import DialogActions                    from '@material-ui/core/DialogActions';
import DialogTitle                      from '@material-ui/core/DialogTitle';

import PropTypes from 'prop-types';

class ConfirmationDialog extends React.PureComponent {

  onClose = () => {
    const { onClose } = this.props;
    onClose();
  };
  onConfirm = () => {
    const { onConfirm } = this.props;
    onConfirm();
    this.onClose();
  };

  render() {

    const { open, title, subheading, destructive } = this.props;
    return (
      <Dialog
        open={!!open}
        onClose={this.onClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle>{ title }</DialogTitle>
        <DialogContent>
          <DialogContentText variant="body1">
            { subheading }
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={this.onClose} color="primary">No</Button>
          <Button variant="contained" onClick={this.onConfirm} color={destructive ? 'secondary' : 'primary'} autoFocus>Yes</Button>
        </DialogActions>
      </Dialog>
    );
  }
}

ConfirmationDialog.propTypes = {
  open: PropTypes.bool,
  title: PropTypes.string,
  subheading: PropTypes.string,
  destructive: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired
};

export default ConfirmationDialog;

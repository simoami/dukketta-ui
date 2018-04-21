import React from 'react';
import Button from 'material-ui/Button';
import Dialog, { DialogContent, DialogContentText, DialogActions, DialogTitle } from 'material-ui/Dialog';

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

    const { open, title, subheading } = this.props;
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
          <Button variant="raised" onClick={this.onConfirm} color="primary" autoFocus>Yes</Button>
        </DialogActions>
      </Dialog>
    );
  }
}

ConfirmationDialog.propTypes = {
  open: PropTypes.bool,
  title: PropTypes.string,
  subheading: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired
};

export default ConfirmationDialog;

import React, {Component} from 'react';
import {
  Button,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogActions,
  DialogTitle
} from 'material-ui';
import PropTypes from 'prop-types';

class ConfirmationDialog extends Component {

  onClose = () => {
    const { item } = this.props;

    if(item.onClose){
      item.onClose(item.id);
    }
  };
  onConfirm = () => {
    const { item } = this.props;

    if (item.onConfirm) {
      item.onConfirm(item.id);
    }
    this.onClose();
  };

  render() {

    const { item, open } = this.props;
    return (
      <Dialog
        open={!!open}
        onClose={this.onClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle>{ item && item.title }</DialogTitle>
        <DialogContent>
          <DialogContentText>
            { item && item.subheading }
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={this.onClose} color="primary">No</Button>
          <Button onClick={this.onConfirm} color="primary" autoFocus>Yes</Button>
        </DialogActions>
      </Dialog>
    );
  }
}

ConfirmationDialog.propTypes = {
  open: PropTypes.bool,
  item: PropTypes.shape({
    id: PropTypes.number,
    title: PropTypes.string,
    subheading: PropTypes.string,
    onClose: PropTypes.func.isRequired,
    onConfirm: PropTypes.func.isRequired
  })
};

export default ConfirmationDialog;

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

class DeleteDialog extends Component {

  render() {
    const { title, subheading, open, onCancelDelete, onConfirmDelete } = this.props;
    return (
      <Dialog
        open={!!open}
        onClose={onCancelDelete}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            { subheading || 'Are you sure you want to delete this item?' }
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={onCancelDelete} color="primary">No</Button>
          <Button onClick={onConfirmDelete} color="primary" autoFocus>Yes</Button>
        </DialogActions>
      </Dialog>
    );
  }
}

DeleteDialog.propTypes = {
  open: PropTypes.bool,
  title: PropTypes.string,
  subheading: PropTypes.string,
  onCancelDelete: PropTypes.func.isRequired,
  onConfirmDelete: PropTypes.func.isRequired
};

export default DeleteDialog;

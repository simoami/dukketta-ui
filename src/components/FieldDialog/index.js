import React from 'react';
import PropTypes from 'prop-types';
import TextField from 'material-ui/TextField';
import Button from 'material-ui/Button';
import Dialog, { DialogContent, DialogContentText, DialogActions, DialogTitle } from 'material-ui/Dialog';

class FieldDialog extends React.PureComponent {

  onClose = () => {
    this.props.onClose();
  };

  onConfirm = () => {
    this.props.onConfirm(this.field.value);
    this.onClose();
  };

  focusField = (f) => {
    if (f) {
      this.field = f;
      setTimeout(() => f.select(), 50);
    }
  };

  render() {

    /* eslint-disable no-unused-vars */
    const { open, title, subheading, fieldTitle, fieldType, fieldValue, confirmLabel, onConfirm, onClose, ...props } = this.props;

    return (
      <Dialog
        open={!!open}
        onClose={this.onClose}
        disableAutoFocus={true}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        {...props}
      >
        <DialogTitle>{ title }</DialogTitle>
        <DialogContent>
          <DialogContentText variant="body1">
            { subheading }
          </DialogContentText>
          <TextField
            fullWidth
            margin="dense"
            label={ fieldTitle }
            defaultValue={ fieldValue }
            type={ fieldType }
            inputProps={{
              ref: this.focusField
            }}
            onChange={this.onChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={this.onClose} color="primary">Cancel</Button>
          <Button onClick={this.onConfirm} color="primary" autoFocus>{confirmLabel}</Button>
        </DialogActions>
      </Dialog>
    );
  }
}

FieldDialog.propTypes = {
  open: PropTypes.bool,
  title: PropTypes.string,
  subheading: PropTypes.string,
  fieldTitle: PropTypes.string,
  fieldType: PropTypes.string,
  fieldValue: PropTypes.string,
  confirmLabel: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired
};

FieldDialog.defaultProps = {
  open: false,
  fieldTitle: '',
  fieldType: 'text',
  confirmLabel: 'Confirm',
  fieldValue: 'Untitled'
};

export default FieldDialog;

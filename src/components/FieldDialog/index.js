import React from 'react';
import PropTypes from 'prop-types';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogActions from '@material-ui/core/DialogActions';
import DialogTitle from '@material-ui/core/DialogTitle';
import { FormattedMessage } from 'react-intl';

class FieldDialog extends React.PureComponent {
  onClose = () => {
    const { onClose } = this.props;
    onClose && onClose();
  };

  onConfirm = () => {
    const { onConfirm } = this.props;
    onConfirm && onConfirm(this.field.value);
  };

  focusField = f => {
    if (f) {
      this.field = f;
      setTimeout(() => f.select(), 50);
    }
  };

  render() {
    /* eslint-disable no-unused-vars */
    const {
      open,
      title,
      subheading,
      fieldTitle,
      fieldType,
      fieldValue,
      confirmLabel,
      onConfirm,
      onClose,
      ...props
    } = this.props;

    return (
      <Dialog
        open={!!open}
        onClose={this.onClose}
        disableAutoFocus={true}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        {...props}
      >
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          {subheading && (
            <DialogContentText variant="body1">{subheading}</DialogContentText>
          )}
          <TextField
            fullWidth
            margin="dense"
            label={fieldTitle}
            defaultValue={fieldValue}
            type={fieldType}
            inputProps={{
              ref: this.focusField
            }}
            onChange={this.onChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={this.onClose} color="primary">
            <FormattedMessage id="common.actions.cancel" />
          </Button>
          <Button
            onClick={this.onConfirm}
            variant="contained"
            color="primary"
            autoFocus
          >
            {confirmLabel}
          </Button>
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
  confirmLabel: <FormattedMessage id="common.actions.confirm" />,
  fieldValue: 'Untitled'
};

export default FieldDialog;

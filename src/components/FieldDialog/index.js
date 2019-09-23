import React from 'react';
import PropTypes from 'prop-types';
import useMediaQuery from '@material-ui/core/useMediaQuery';
import { FormattedMessage } from 'react-intl';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogActions from '@material-ui/core/DialogActions';
import DialogTitle from '@material-ui/core/DialogTitle';

const FieldDialog = ({
  open,
  title,
  subheading,
  fieldTitle,
  fieldType,
  fieldValue,
  confirmLabel,
  onChange,
  onConfirm,
  onClose,
  ...props
}) => {
  const fullscreen = useMediaQuery(theme => theme.breakpoints.down('xs'));
  const onConfirmFn = () => {
    onConfirm && onConfirm(this.field.value);
  };

  return (
    <Dialog
      open={!!open}
      onClose={onClose}
      disableAutoFocus={true}
      fullScreen={fullscreen}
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
          inputRef={e => e && e.select()}
          autoFocus
          onChange={onChange}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary">
          <FormattedMessage id="common.actions.cancel" />
        </Button>
        <Button onClick={onConfirmFn} variant="contained" color="primary">
          {confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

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

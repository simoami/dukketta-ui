import React from 'react'
import PropTypes from 'prop-types'
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogTitle from '@material-ui/core/DialogTitle';
import Button from '@material-ui/core/Button';
import Typography from '@material-ui/core/Typography';
import { FormattedMessage } from 'react-intl';

const SecurityProtectionDialog = ({ open, onClose }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      keepMounted
      aria-labelledby="security-protection-dialog-title"
      aria-describedby="security-protection-dialog-description"
    >
      <DialogTitle id="security-protection-dialog-title">How We Protect Your Security</DialogTitle>
      <DialogContent>
        <Typography variant="body1">
            At Dukketta, our highest priority is keeping your financial data safe and secure. 
            Your data is stored at a PCI-compliant data center that uses the same secure AES 
            256-bit encryption in use at major banks and financial institutions worldwide. 
            We perform regular 3rd party security audits, and use RSA, Verisign and other industry 
            state of the art security solutions and practices to protect our site.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary" autoFocus>
          <FormattedMessage id="common.actions.ok" />
        </Button>
      </DialogActions>
    </Dialog>
  )
}

SecurityProtectionDialog.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func
};

export default SecurityProtectionDialog

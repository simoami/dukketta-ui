import React                            from 'react';
import Button                           from '@material-ui/core/Button';
import PropTypes                        from 'prop-types';
import Dialog                           from '@material-ui/core/Dialog'
import DialogContent                    from '@material-ui/core/DialogContent';
import DialogContentText                from '@material-ui/core/DialogContentText';
import DialogActions                    from '@material-ui/core/DialogActions';
import DialogTitle                      from '@material-ui/core/DialogTitle';
import red                              from '@material-ui/core/colors/red';
import { withStyles }                   from '@material-ui/core/styles';


const styles = theme => ({
  destructiveButton: {
    background: red['600'],
    color: theme.palette.common.white,
    '&:hover': {
      background: red['700']
    }
  }
});

class ConfirmationDialog extends React.PureComponent {

  onClose = () => {
    const { onClose } = this.props;
    onClose && onClose();
  };
  onConfirm = () => {
    const { onConfirm } = this.props;
    onConfirm && onConfirm();
  };

  render() {

    const { classes, open, title, subheading, destructive } = this.props;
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
          <Button variant="contained" className={destructive ? classes.destructiveButton : null} onClick={this.onConfirm} color={destructive ? 'inherit' : 'primary'} autoFocus>Yes</Button>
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

export default withStyles(styles)(ConfirmationDialog);

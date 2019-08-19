import React from 'react';
import Button from '@material-ui/core/Button';
import PropTypes from 'prop-types';
import cn from 'classnames';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import CardHeader from '@material-ui/core/CardHeader';
import HighlightOffIcon from '@material-ui/icons/HighlightOff';
import red from '@material-ui/core/colors/red';
import { makeStyles } from '@material-ui/styles';
import Typography from '@material-ui/core/Typography';

const useStyles = makeStyles(theme => ({
  destructiveButton: {
    background: red['600'],
    color: theme.palette.common.white,
    '&:hover': {
      background: red['700']
    }
  },
  avatar: {
    width: 60,
    height: 60
  },
  icon: {
    width: 60,
    height: 60
  },
  destructiveColor: {
    color: red[600]
  },
  cardHeader: {
    padding: theme.spacing(1)
  }
}));

const ConfirmationDialog = ({
  open,
  title,
  subheading,
  destructive,
  onClose,
  onConfirm
}) => {
  const classes = useStyles();
  const onCloseFn = () => {
    onClose && onClose();
  };

  return (
    <Dialog
      open={!!open}
      onClose={onCloseFn}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
    >
      {/* <DialogTitle>{title}</DialogTitle> */}
      <DialogContent>
        <CardHeader
          className={classes.cardHeader}
          avatar={
            <HighlightOffIcon
              className={cn(classes.icon, {
                [classes.destructiveColor]: destructive
              })}
            />
          }
          title={<Typography variant="subtitle1">{title}</Typography>}
          subheader={subheading}
        />
      </DialogContent>

      {/* <DialogContent>
          <DialogContentText variant="body1">
            {subheading}
          </DialogContentText>
        </DialogContent> */}
      <DialogActions>
        <Button onClick={onClose} color="primary">
          No
        </Button>
        <Button
          variant="contained"
          className={destructive ? classes.destructiveButton : null}
          onClick={onConfirm}
          color={destructive ? 'inherit' : 'primary'}
          autoFocus
        >
          Yes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

ConfirmationDialog.propTypes = {
  open: PropTypes.bool,
  title: PropTypes.string,
  subheading: PropTypes.string,
  destructive: PropTypes.bool,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired
};

export default ConfirmationDialog;

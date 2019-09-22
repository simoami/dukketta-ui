/**
 * NotificationBar
 */

import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import PropTypes from 'prop-types';
import cn from 'classnames';
import { makeStyles } from '@material-ui/styles';
import Button from '@material-ui/core/Button';
import Info from '@material-ui/icons/InfoOutlined';
import Success from '@material-ui/icons/CheckCircleOutline';
import Warning from '@material-ui/icons/WarningOutlined';
import Danger from '@material-ui/icons/ErrorOutline';
import Typography from '@material-ui/core/Typography';

/* component styles */
import { styles } from './styles.scss';

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    color: 'gray',
    position: 'relative',
    padding: theme.spacing(1.5, 3),
    borderTop: `1px solid ${theme.standards.colors.gray[300]}`
  },
  variantDefault: {
    background: theme.palette.common.white
  },
  variantBoxed: {
    background: theme.standards.colors.gray[200] // '#f1f2f3'
  },
  gutters: {
    marginBottom: theme.spacing(2)
  }
}));

const NotificationBar = ({
  style,
  type,
  message,
  effect,
  html,
  closeable,
  disableGutters,
  variant = 'boxed',
  id,
  timeout,
  onShow,
  onClose
}) => {
  const classes = useStyles();
  let closeTimer;
  useEffect(() => {
    if (typeof timeout === 'number') {
      closeTimer = setTimeout(() => {
        handleClose();
      }, timeout);
    }
    onShow && onShow();
    return () => clearTimeout(closeTimer);
  }, []);

  const handleClose = () => {
    let closingTimeout;
    const currentElem = ReactDOM.findDOMNode(this);
    const animationClose = () => {
      currentElem.style.display = 'none';
      clearTimeout(closingTimeout);
      onClose && onClose();
    };
    if (!currentElem.classList.contains('has-effect')) {
      animationClose();
    } else {
      currentElem.classList.remove('show');
      closingTimeout = setTimeout(function() {
        currentElem.classList.add('hide');
      }, 100);
      currentElem.removeEventListener(
        'webkitAnimationEnd',
        animationClose,
        false
      );
      currentElem.removeEventListener('animationend', animationClose, false);
      currentElem.addEventListener('webkitAnimationEnd', animationClose, false);
      currentElem.addEventListener('animationend', animationClose, false);
    }
  };

  const classNames = `alert ${styles} ${type} ${
    effect ? `has-effect effect-${effect}` : ''
  } show`;
  const wrappedMessage = html ? (
    <span dangerouslySetInnerHTML={{ __html: message }} />
  ) : (
    message
  );

  if (!html && !message) {
    return null;
  }

  // <div className='icon-close' onClick={handleClose}><Clear /></div>

  return (
    <div
      id={id}
      className={cn(classes.root, classNames, {
        [classes.variantDefault]: variant === 'default',
        [classes.variantBoxed]: variant === 'boxed',
        [classes.gutters]: !disableGutters
      })}
      style={style}
    >
      {type === 'info' && <Info className="icon" />}
      {type === 'success' && <Success className="icon" />}
      {type === 'warning' && <Warning className="icon" />}
      {type === 'error' && <Danger color="error" className="icon" />}
      <Typography variant="body2" style={{ flex: 1 }}>
        {wrappedMessage}
      </Typography>
      {closeable && (
        <div className="action">
          <Button color="primary" size="small" onClick={handleClose}>
            Dismiss
          </Button>
        </div>
      )}
    </div>
  );
};

NotificationBar.propTypes = {
  type: PropTypes.oneOf(['info', 'success', 'warning', 'error']).isRequired,
  variant: PropTypes.oneOf(['default', 'boxed']),
  message: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  timeout: PropTypes.oneOfType([PropTypes.oneOf(['none']), PropTypes.number]),
  effect: PropTypes.string,
  onShow: PropTypes.func,
  onClose: PropTypes.func,
  html: PropTypes.bool,
  closeable: PropTypes.bool,
  disableGutters: PropTypes.bool
};

export default NotificationBar;

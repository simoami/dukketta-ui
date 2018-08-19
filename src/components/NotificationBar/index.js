/**
 * NotificationBar
 */

import React from 'react';
import ReactDOM from 'react-dom';
import PropTypes from 'prop-types';
import Button from '@material-ui/core/Button';
import Info from '@material-ui/icons/Info';
import Success from '@material-ui/icons/CheckCircle';
import Warning from '@material-ui/icons/Warning';
import Danger from '@material-ui/icons/Error';
import Typography from '@material-ui/core/Typography';

/* component styles */
import {
  styles
} from './styles.scss';

class NotificationBar extends React.PureComponent {

  componentDidMount() {
    if (typeof this.props.timeout === 'number') {
      this.closeTimer = setTimeout(() => {
        this.handleClose()
      }, this.props.timeout);
    }
    if (this.props.onShow) {
      this.props.onShow();
    }
  }

  handleClose() {
    let closingTimeout;
    const currentElem = ReactDOM.findDOMNode(this);
    const animationClose = () => {
      currentElem.style.display = 'none';
      clearTimeout(closingTimeout);
      if (this.props.onClose) {
        this.props.onClose();
      }
    };
    if (!currentElem.classList.contains('has-effect')) {
      animationClose();
    } else {
      currentElem.classList.remove('show');
      closingTimeout = setTimeout(function () {
        currentElem.classList.add('hide');
      }, 100);
      currentElem.removeEventListener('webkitAnimationEnd', animationClose, false);
      currentElem.removeEventListener('animationend', animationClose, false);
      currentElem.addEventListener('webkitAnimationEnd', animationClose, false);
      currentElem.addEventListener('animationend', animationClose, false);
    }
  }

  render() {

    const {
      style,
      type,
      message,
      effect,
      html,
      closeable,
      id
    } = this.props;

    const classNames = `alert ${styles} ${type} ${effect ? `has-effect effect-${effect}` : ''} show`;
    const wrappedMessage = html ? <span dangerouslySetInnerHTML={{__html: message}} /> : message;
    const handleClose = this.handleClose.bind(this);

    // <div className='icon-close' onClick={handleClose}><Clear /></div>

    return (
      <div id={id} className={classNames} style={style}>
        { type === 'info' && <Info className="icon" /> }
        { type === 'success' && <Success className="icon" /> }
        { type === 'warning' && <Warning className="icon" /> }
        { type === 'error' && <Danger color="error" className="icon" /> }
        <Typography variant="body1" style={{flex: 1}}>{ wrappedMessage }</Typography>
        { closeable &&
          <div className="action">
            <Button color="primary" size="small" onClick={handleClose}>Dismiss</Button>
          </div>
        }
      </div>
    );
  }
}

NotificationBar.propTypes = {
  type: PropTypes.oneOf(['info', 'success', 'warning', 'error']).isRequired,
  message: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.node
  ]),
  timeout: PropTypes.oneOfType([
    PropTypes.oneOf(['none']),
    PropTypes.number
  ]),
  effect: PropTypes.string,
  onShow: PropTypes.func,
  onClose: PropTypes.func,
  html: PropTypes.bool,
  closeable: PropTypes.bool
};

export default NotificationBar;

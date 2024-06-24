/**
 * NotificationBar
 */

import React, { useEffect, useRef, useCallback } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core/styles'
import Button from '@material-ui/core/Button'
import Info from '@material-ui/icons/InfoOutlined'
import Success from '@material-ui/icons/CheckCircleOutline'
import Warning from '@material-ui/icons/WarningOutlined'
import Danger from '@material-ui/icons/ErrorOutline'
import Typography from '@material-ui/core/Typography'
/* component styles */
import styles from './styles.module.css'

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    color: 'gray',
    position: 'relative',
    padding: theme.spacing(1.5, 2),
    borderTop: `1px solid ${theme.standards.colors.gray[300]}`,
    borderRadius: 3,
  },
  variantDefault: {
    background: theme.palette.common.white,
  },
  variantBoxed: {
    background: theme.standards.colors.gray[200], // '#f1f2f3'
  },
  gutters: {
    marginBottom: theme.spacing(2),
  },
  label: {},
  icon: {
    margin: theme.spacing(0.5, 1.5, 0.5, 0),
  },
  infoIcon: {
    fill: '#4171b3',
  },
  successIcon: {
    fill: '#27ae60',
  },
  warningIcon: {
    fill: '#f1c40f',
  },
  errorIcon: {
    fill: '#e74c3c',
  },
}))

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
  onClose,
}) => {
  const classes = useStyles()
  const barEl = useRef(null)
  const closeTimer = useRef(null)

  const handleClose = useCallback(() => {
    let closingTimeout
    const currentElem = barEl.current
    const animationClose = () => {
      currentElem.style.display = 'none'
      clearTimeout(closingTimeout)
      onClose && onClose()
    }
    if (!currentElem.classList.contains('has-effect')) {
      animationClose()
    } else {
      currentElem.classList.remove('show')
      closingTimeout = setTimeout(() => {
        currentElem.classList.add(styles.hide)
      }, 100)
      currentElem.removeEventListener('webkitAnimationEnd', animationClose, false)
      currentElem.removeEventListener('animationend', animationClose, false)
      currentElem.addEventListener('webkitAnimationEnd', animationClose, false)
      currentElem.addEventListener('animationend', animationClose, false)
    }
  }, [onClose])

  const effectClassName = styles[`effect-${effect}`]
  const classNames = `alert ${type} ${effect ? `has-effect ${effectClassName}` : ''} ${styles.show}`

  const wrappedMessage = html ? <span dangerouslySetInnerHTML={{ __html: message }} /> : message

  useEffect(() => {
    if (typeof timeout === 'number') {
      closeTimer.current = setTimeout(() => {
        handleClose()
      }, timeout)
    }
    onShow && onShow()
    return () => clearTimeout(closeTimer.current)
  }, [handleClose, onShow, timeout])

  if (!html && !message) {
    return null
  }

  // <div className='icon-close' onClick={handleClose}><Clear /></div>

  return (
    <div
      id={id}
      ref={barEl}
      className={cn(classes.root, classNames, {
        [classes.variantDefault]: variant === 'default',
        [classes.variantBoxed]: variant === 'boxed',
        [classes.gutters]: !disableGutters,
      })}
      style={style}
    >
      {type === 'info' && <Info className={cn(classes.icon, classes.infoIcon)} />}
      {type === 'success' && <Success className={cn(classes.icon, classes.successIcon)} />}
      {type === 'warning' && <Warning className={cn(classes.icon, classes.warningIcon)} />}
      {type === 'error' && <Danger color="error" className={cn(classes.icon, classes.errorIcon)} />}
      <Typography className={classes.label} variant="body2" style={{ flex: 1 }}>
        {wrappedMessage}
      </Typography>
      {closeable && (
        <div className={styles.action}>
          <Button color="primary" size="small" onClick={handleClose}>
            Dismiss
          </Button>
        </div>
      )}
    </div>
  )
}

NotificationBar.propTypes = {
  type: PropTypes.oneOf(['info', 'success', 'warning', 'error']).isRequired,
  variant: PropTypes.oneOf(['default', 'boxed']),
  message: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  timeout: PropTypes.oneOfType([PropTypes.oneOf(['none']), PropTypes.number]),
  effect: PropTypes.oneOf(['scale']),
  onShow: PropTypes.func,
  onClose: PropTypes.func,
  html: PropTypes.bool,
  closeable: PropTypes.bool,
  disableGutters: PropTypes.bool,
}

export default NotificationBar

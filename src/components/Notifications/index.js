import React, { useRef, useState, useCallback, useEffect } from 'react'
import Snackbar from '@material-ui/core/Snackbar'
import { withStyles } from '@material-ui/core/styles'
import { compose } from 'recompose'
import NotificationContent from './NotificationContent'

const styles = theme => ({
  snackbar: {
    // margin: 20 + theme.spacing(1)
  },
  snackbarContent: {
    fontWeight: theme.typography.fontWeightRegular,
  },
})

let notifyFn

const Notifications = ({
  classes,
  ...otherProps
}) => {
  const [open, setOpen] = useState(false)
  const [messageInfo, setMessageInfo] = useState({})

  const queue = useRef([])

  const processQueue = useCallback(() => {
    if (queue.current.length) {
      const messageInfo = queue.current.shift()
      setMessageInfo(messageInfo)
      setOpen(true)
    }
  }, [])

  const showMessage = useCallback(params => {
    const messageInfo = {
      ...params,
      key: new Date().getTime(),
    }
    queue.current.push(messageInfo)
    if (open) {
      // immediately begin dismissing current message
      // to start showing new one
      setOpen(false)
    } else {
      processQueue()
    }
  }, [open, processQueue])

  const onClose = useCallback((event, reason) => {
    if (reason === 'clickaway') return
    setOpen(false)
  }, [])

  const onExited = useCallback(() => {
    processQueue()
  }, [processQueue])

  useEffect(() => {
    notifyFn = showMessage
  }, [showMessage])

  const { key, message, type = 'info', duration } = messageInfo

  return (
    <Snackbar
      key={key}
      open={open}
      autoHideDuration={duration || 2000}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      onClose={onClose}
      onExited={onExited}
      className={classes.snackbar}
      {...otherProps}
    >
      <NotificationContent
        className={classes.snackbarContent}
        onClose={onClose}
        variant={type}
        message={message}
      />
    </Snackbar>
  )
}

export function notify({ message, type, duration }) {
  notifyFn && notifyFn({ message, type, duration })
}

export function notifyInfo(message) {
  notifyFn && notifyFn({ message, type: 'info', duration: 6000 })
}

export function notifySuccess(message) {
  notifyFn && notifyFn({ message, type: 'success', duration: 6000 })
}

export function notifyWarning(message) {
  notifyFn && notifyFn({ message, type: 'warning', duration: 7000 })
}

export function notifyError(message) {
  notifyFn && notifyFn({
    message: message instanceof Error ? message.message : message,
    type: 'error',
    duration: 8000,
  })
}

export default compose(
  withStyles(styles),
)(Notifications)

import React, {
  useRef,
  useState,
  useCallback,
  useEffect,
  FC,
  MouseEventHandler,
  SyntheticEvent,
} from 'react'
import Snackbar from '@material-ui/core/Snackbar'
import { withStyles } from '@material-ui/core/styles'
import compose from '@shopify/react-compose'
import NotificationContent from './NotificationContent'

const styles: Parameters<typeof withStyles>[0] = (theme) => ({
  snackbar: {
    // margin: 20 + theme.spacing(1)
  },
  snackbarContent: {
    fontWeight: theme.typography.fontWeightRegular,
  },
})

export interface MessageInfo {
  key: number
  message: string
  type: 'info' | 'success' | 'warning'
  duration: number
}
let notifyFn: Function
interface FCProps {
  classes: Record<keyof ReturnType<typeof styles>, string>
}
const Notifications: FC<FCProps> = ({ classes, ...otherProps }) => {
  const [open, setOpen] = useState(false)
  const [messageInfo, setMessageInfo] = useState<MessageInfo>({} as MessageInfo)

  const queue = useRef<MessageInfo[]>([])

  const processQueue = useCallback(() => {
    if (queue.current.length) {
      const messageInfo = queue.current.shift()!
      setMessageInfo(messageInfo)
      setOpen(true)
    }
  }, [])

  const showMessage = useCallback(
    (params: MessageInfo) => {
      const messageInfo: MessageInfo = {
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
    },
    [open, processQueue],
  )

  const onClose = useCallback((event: SyntheticEvent, reason?: string) => {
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

export function notify({ message, type, duration }: Partial<MessageInfo>) {
  notifyFn && notifyFn({ message, type, duration })
}

export function notifyInfo(message: string) {
  notifyFn && notifyFn({ message, type: 'info', duration: 6000 })
}

export function notifySuccess(message: string) {
  notifyFn && notifyFn({ message, type: 'success', duration: 6000 })
}

export function notifyWarning(message: string) {
  notifyFn && notifyFn({ message, type: 'warning', duration: 7000 })
}

export function notifyError(message: Error | string) {
  notifyFn &&
    notifyFn({
      message: message instanceof Error ? message.message : message,
      type: 'error',
      duration: 8000,
    })
}

export default compose(withStyles(styles))(Notifications)

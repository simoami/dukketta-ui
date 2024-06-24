import React, { useEffect, useCallback, useState, useRef, FC, ReactNode } from 'react'
import Button from '@/components/Button'
import cn from 'classnames'
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import CardHeader from '@material-ui/core/CardHeader'
import HighlightOffIcon from '@material-ui/icons/HighlightOff'
import red from '@material-ui/core/colors/red'
import { makeStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'

let openConfirmDialogFn: Function

const useStyles = makeStyles((theme) => ({
  destructive: {
    border: `2px solid ${red[500]}`,
  },
  avatar: {
    width: 60,
    height: 60,
  },
  icon: {
    width: 60,
    height: 60,
  },
  destructiveColor: {
    color: red[600],
  },
  content: {
    paddingBottom: 0,
  },
  cardHeader: {
    padding: theme.spacing(1),
  },
}))

const ConfirmationDialog: FC = () => {
  const classes = useStyles()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('Are you sure?')
  const [message, setMessage] = useState('')
  const [destructive, setDestructive] = useState(false)
  const confirmFn = useRef<Function>()
  const handleConfirm = useCallback(() => {
    setOpen(false)
    typeof confirmFn.current === 'function' && confirmFn.current(true)
  }, [])
  const handleClose = useCallback(() => {
    setOpen(false)
    confirmFn.current = undefined
  }, [])

  const openConfirmDialog = useCallback(({ title, message, destructive, onConfirm }) => {
    setOpen(true)
    setTitle(title)
    setMessage(message)
    setDestructive(destructive)
    confirmFn.current = onConfirm
  }, [])
  useEffect(() => {
    openConfirmDialogFn = openConfirmDialog
  }, [openConfirmDialog])

  return (
    <Dialog
      classes={{ paper: cn({ [classes.destructive]: destructive }) }}
      open={!!open}
      onClose={handleClose}
    >
      {/* <DialogTitle>{title}</DialogTitle> */}
      <DialogContent className={classes.content}>
        <CardHeader
          className={classes.cardHeader}
          avatar={
            destructive ? (
              <HighlightOffIcon className={cn(classes.icon, classes.destructiveColor)} />
            ) : null
          }
          // subheaderTypographyProps={{ variant: 'body2' }}
          title={
            <Typography variant="subtitle1" gutterBottom>
              {title}
            </Typography>
          }
          subheader={message}
        />
      </DialogContent>

      {/* <DialogContent>
          <DialogContentText variant="body1">
            {message}
          </DialogContentText>
        </DialogContent> */}
      <DialogActions>
        <Button onClick={handleClose} color="primary" autoFocus>
          No
        </Button>
        <Button
          variant={destructive ? undefined : 'contained'}
          destructive={destructive}
          onClick={handleConfirm}
          color={destructive ? 'inherit' : 'primary'}
        >
          Yes
        </Button>
      </DialogActions>
    </Dialog>
  )
}

ConfirmationDialog.propTypes = {}

export function openConfirmDialog({
  title,
  message,
  destructive,
  onConfirm,
}: {
  title: ReactNode
  message: ReactNode
  destructive?: boolean
  onConfirm?: Function
}) {
  openConfirmDialogFn({ title, message, destructive, onConfirm })
}

export default ConfirmationDialog

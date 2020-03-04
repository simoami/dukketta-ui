import React, { useEffect, useCallback, useState, useRef } from 'react'
import Button from '@material-ui/core/Button'
import cn from 'classnames'
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogActions from '@material-ui/core/DialogActions'
import CardHeader from '@material-ui/core/CardHeader'
import HighlightOffIcon from '@material-ui/icons/HighlightOff'
import red from '@material-ui/core/colors/red'
import { makeStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'

let openConfirmDialogFn

const useStyles = makeStyles(theme => ({
  destructiveButton: {
    background: red['600'],
    color: theme.palette.common.white,
    '&:hover': {
      background: red['700'],
    },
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
  cardHeader: {
    padding: theme.spacing(1),
  },
}))

const ConfirmationDialog = () => {
  const classes = useStyles()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('Are you sure?')
  const [message, setMessage] = useState('')
  const [destructive, setDestructive] = useState(false)
  const confirmFn = useRef(null)
  const onConfirmFn = useCallback(() => {
    setOpen(false)
    typeof confirmFn.current === 'function' && confirmFn.current(true)
  }, [])
  const onCloseFn = useCallback(() => {
    setOpen(false)
    confirmFn.current = null
  }, [])

  const openConfirmDialog = useCallback(
    ({ title, message, destructive, onConfirm }) => {
      setOpen(true)
      setTitle(title)
      setMessage(message)
      setDestructive(destructive)
      confirmFn.current = onConfirm
    },
    [],
  )
  useEffect(() => {
    openConfirmDialogFn = openConfirmDialog
  }, [openConfirmDialog])

  return (
    <Dialog
      open={!!open}
      onClose={onCloseFn}
    >
      {/* <DialogTitle>{title}</DialogTitle> */}
      <DialogContent>
        <CardHeader
          className={classes.cardHeader}
          avatar={
            destructive
              ? (
                <HighlightOffIcon
                  className={cn(classes.icon, classes.destructiveColor)}
                />
              )
              : null
          }
          title={<Typography variant="subtitle1">{title}</Typography>}
          subheader={message}
        />
      </DialogContent>

      {/* <DialogContent>
          <DialogContentText variant="body1">
            {message}
          </DialogContentText>
        </DialogContent> */}
      <DialogActions>
        <Button onClick={onCloseFn} color="primary">
          No
        </Button>
        <Button
          variant="contained"
          className={destructive ? classes.destructiveButton : null}
          onClick={onConfirmFn}
          color={destructive ? 'inherit' : 'primary'}
          autoFocus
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
}) {
  openConfirmDialogFn({ title, message, destructive, onConfirm })
}

export default ConfirmationDialog

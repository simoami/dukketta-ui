import React, { FC } from 'react'
import PropTypes from 'prop-types'
import { WithStyles, withStyles } from '@material-ui/core/styles'
import classnames from 'classnames'
// Components
import CheckCircleIcon from '@material-ui/icons/CheckCircle'
import ErrorIcon from '@material-ui/icons/Error'
import InfoIcon from '@material-ui/icons/Info'
import CloseIcon from '@material-ui/icons/Close'
import green from '@material-ui/core/colors/green'
import amber from '@material-ui/core/colors/amber'
import blue from '@material-ui/core/colors/blue'
import IconButton from '@material-ui/core/IconButton'
import SnackbarContent from '@material-ui/core/SnackbarContent'
import WarningIcon from '@material-ui/icons/Warning'

const variantIcon = {
  success: CheckCircleIcon,
  warning: WarningIcon,
  error: ErrorIcon,
  info: InfoIcon,
}

const styles: Parameters<typeof withStyles>[0] = (theme) => ({
  success: {
    backgroundColor: green[600],
  },
  error: {
    backgroundColor: theme.palette.error.dark,
  },
  info: {
    backgroundColor: blue[700], // theme.palette.primary.dark
  },
  warning: {
    backgroundColor: amber[700],
    color: theme.palette.common.black,
  },
  icon: {
    fontSize: 20,
  },
  iconVariant: {
    opacity: 0.8,
    marginRight: theme.spacing(1),
  },
  message: {
    display: 'flex',
    alignItems: 'center',
  },
})

interface FCProps {
  classes: Record<keyof ReturnType<typeof styles>, string>
  className?: string
  message: string
  onClose?: React.MouseEventHandler<HTMLButtonElement>
  variant: keyof typeof variantIcon
}

const NotificationContent: FC<FCProps> = ({
  classes,
  className,
  message,
  onClose,
  variant,
  ...other
}) => {
  const Icon = variantIcon[variant]

  return (
    <SnackbarContent
      className={classnames(classes[variant], className)}
      aria-describedby="client-snackbar"
      message={
        <span id="client-snackbar" className={classes.message}>
          <Icon className={classnames(classes.icon, classes.iconVariant)} />
          {message}
        </span>
      }
      action={[
        <IconButton key="close" aria-label="Close" color="inherit" onClick={onClose}>
          <CloseIcon className={classes.icon} />
        </IconButton>,
      ]}
      {...other}
    />
  )
}

NotificationContent.propTypes = {
  // classes: PropTypes.object.isRequired,
  // className: PropTypes.string,
  // message: PropTypes.node,
  // onClose: PropTypes.func,
  // variant: PropTypes.oneOf(['info', 'success', 'warning', 'error']).isRequired,
}

export default withStyles(styles)(NotificationContent)

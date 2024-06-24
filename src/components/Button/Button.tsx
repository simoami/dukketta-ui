import React, { ReactNode } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import MuiButton from '@material-ui/core/Button'
import CircularProgress from '@material-ui/core/CircularProgress'
import { makeStyles, fade } from '@material-ui/core/styles'
import { red } from '@material-ui/core/colors'
import { ButtonTypeMap } from '@material-ui/core/Button'

const useStyles = makeStyles((theme) => ({
  root: {
    overflow: 'hidden',
  },
  label: {
    width: '100%', // Ensure the correct width for iOS Safari
    display: 'inherit',
    alignItems: 'inherit',
    justifyContent: 'inherit',
    transition: 'all 0.25s cubic-bezier(0, 0.03, 0.63, 1.68)',
    opacity: 1,
    transform: 'scale(1)',
    '$busy &': {
      opacity: 0,
      transform: 'scale(0.5)',
    },
  },
  destructiveContained: {
    fontWeight: theme.typography.fontWeightBold,
    backgroundColor: theme.palette.error.main,
    color: theme.palette.common.white,
    '&:hover': {
      backgroundColor: theme.palette.error.light,
    },
  },
  destructiveOutlined: {
    color: red[800],
    borderColor: red[300],
    '&:hover': {
      borderColor: red[600],
      backgroundColor: fade(red[100], 0.2),
    },
  },
  loader: {
    display: 'flex',
    alignItems: 'center',
    position: 'absolute',
    height: '200%',
  },
  loaderText: {
    opacity: 0,
    transition: 'all 0.25s cubic-bezier(0, 0.03, 0.63, 1.38)',
    transform: 'scale(2)',
    '$busy &': {
      opacity: 0.8,
      transform: 'scale(1)',
    },
  },
  spinner: {
    display: 'inherit',
    opacity: 0,
    transition: 'all 0.25s cubic-bezier(0, 0.03, 0.63, 1)',
    transform: 'scale(3)',
    '$busy &': {
      opacity: 0.6,
      transform: 'scale(1)',
    },
  },
  spinnerWithText: {
    marginRight: theme.spacing(1),
  },
  busy: {},
  // icon classes
  /* Styles applied to the startIcon element if supplied. */
  startIcon: {
    display: 'inherit',
    marginRight: 8,
    marginLeft: -4,
    '&$iconSizeSmall': {
      marginLeft: -2,
    },
  },
  /* Styles applied to the endIcon element if supplied. */
  endIcon: {
    display: 'inherit',
    marginRight: -4,
    marginLeft: 8,
    '&$iconSizeSmall': {
      marginRight: -2,
    },
  },
  /* Styles applied to the icon element if supplied and `size="small"`. */
  iconSizeSmall: {
    '& > *:first-child': {
      fontSize: 18,
    },
  },
  /* Styles applied to the icon element if supplied and `size="medium"`. */
  iconSizeMedium: {
    '& > *:first-child': {
      fontSize: 20,
    },
  },
  /* Styles applied to the icon element if supplied and `size="large"`. */
  iconSizeLarge: {
    '& > *:first-child': {
      fontSize: 22,
    },
  },
}))

type IconSize = 'iconSizeSmall' | 'iconSizeMedium' | 'iconSizeLarge'

function capitalize(str: string) {
  return str[0].toUpperCase() + str.substring(1).toLowerCase()
}
const Button = React.forwardRef(
  (
    {
      children,
      busy = false,
      busyLabel,
      size = 'medium',
      variant,
      endIcon: endIconProp,
      startIcon: startIconProp,
      destructive = false,
      onClick,
      ...rest
    }: ButtonTypeMap['props'] & {
      children?: ReactNode
      busy?: boolean
      busyLabel?: string
      destructive?: boolean
      autoFocus?: boolean
      onClick?: Function
    },
    ref,
  ) => {
    const classes = useStyles()

    const startIcon = startIconProp && (
      <span className={cn(classes.startIcon, classes[`iconSize${capitalize(size)}` as IconSize])}>
        {startIconProp}
      </span>
    )
    const endIcon = endIconProp && (
      <span className={cn(classes.endIcon, classes[`iconSize${capitalize(size)}` as IconSize])}>
        {endIconProp}
      </span>
    )

    variant = destructive && !variant ? 'outlined' : variant

    return (
      <MuiButton
        ref={ref}
        // disabled={busy}
        variant={variant}
        disableRipple={busy}
        size={size}
        classes={{
          root: cn(classes.root, {
            [classes.busy]: busy,
            [classes.destructiveOutlined]: destructive && variant === 'outlined',
            [classes.destructiveContained]: destructive && variant !== 'outlined',
          }),
        }}
        onClick={busy ? null : onClick}
        {...rest}
      >
        <div className={classes.label}>
          {startIcon}
          {children}
          {endIcon}
        </div>
        <div className={classes.loader}>
          <div
            className={cn(classes.spinner, {
              [classes.spinnerWithText]: busyLabel,
            })}
          >
            <CircularProgress color="inherit" size={16} />
          </div>
          {busyLabel && <div className={classes.loaderText}>{busyLabel}</div>}
        </div>
      </MuiButton>
    )
  },
)

// Button.displayName = MuiButton.displayName
// Button.muiName = MuiButton.muiName

Button.propTypes = {
  busy: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  busyLabel: PropTypes.string,
  destructive: PropTypes.bool,
  children: PropTypes.node,
}

export default Button

import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import MuiButton from '@material-ui/core/Button'
import CircularProgress from '@material-ui/core/CircularProgress'
import { makeStyles } from '@material-ui/core/styles'

const useStyles = makeStyles(theme => ({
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

function capitalize (str) {
  return str[0].toUpperCase() + str.substring(1).toLowerCase()
}
function Button ({
  children,
  busy = false,
  busyLabel,
  size = 'medium',
  endIcon: endIconProp,
  startIcon: startIconProp,
  onClick,
  ...rest
}) {
  const classes = useStyles()

  const startIcon = startIconProp && (
    <span
      className={cn(classes.startIcon, classes[`iconSize${capitalize(size)}`])}
    >
      {startIconProp}
    </span>
  )
  const endIcon = endIconProp && (
    <span
      className={cn(classes.endIcon, classes[`iconSize${capitalize(size)}`])}
    >
      {endIconProp}
    </span>
  )

  return (
    <MuiButton
      // disabled={busy}
      disableRipple={busy}
      size={size}
      classes={{
        root: cn(classes.root, {
          [classes.busy]: busy,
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
}

Button.propTypes = {
  busy: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  busyLabel: PropTypes.string,
  children: PropTypes.node,
}

export default Button

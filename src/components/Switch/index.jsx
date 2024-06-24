import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { withStyles, makeStyles } from '@material-ui/core/styles'
import MuiSwitch from '@material-ui/core/Switch'
import Tooltip from '@material-ui/core/Tooltip'

const CustomSwitch = withStyles(theme => ({
  root: {
    width: 56,
    height: 42,
    padding: theme.spacing(1.5),
  },
  colorSecondary: {
    '& + $checked': {
      color: '#09C199', // theme.palette.secondary.main
    },
  },
  switchBase: {
    padding: theme.spacing(1.75),
    '&$checked': {
      transform: 'translateX(14px)',
      color: theme.palette.common.white,
    },
    '&$checked + $track': {
      opacity: 1,
      backgroundColor: '#09C199', // theme.palette.secondary.main
    },
    '&$disabled': {
      // color: theme.palette.type === 'light' ? theme.palette.grey[400] : theme.palette.grey[800],
    },
    '&$disabled + $track': {
      backgroundColor: '#9f9f9f',
      opacity: theme.palette.type === 'light' ? 0.7 : 0.6,
    },
    '&$disabled$checked + $track': {
      backgroundColor: '#09C199',
    },

  },
  checked: {},
  disabled: { },
  track: {
    boxShadow: 'none',
    borderRadius: 34 / 2,
    // backgroundColor: '#9f9f9f',
    // opacity: 1,
  },
  thumb: {
    width: 14,
    height: 14,
    boxShadow: 'none',
    color: theme.palette.common.white,
  },
  sizeSmall: {
    width: 44,
    height: 36,
    padding: theme.spacing(1.5),
    '& $thumb': {
      width: 8,
      height: 8,
    },
    '& $track': {
      borderRadius: 20 / 2,
    },
    '& $switchBase': {
      padding: theme.spacing(1.75),
      '&$checked': {
        transform: 'translateX(8px)',
      },
    },
  },
  input: {
    left: '-50%',
    width: '150%',
  },
}))(MuiSwitch)

const useStyles = makeStyles(theme => ({
  noSpace: {
    margin: theme.spacing(0, -1.5),
  },
}))
const Switch = React.forwardRef(
  ({ tooltip, tooltipPlacement, disableGutters, ...props }, ref) => {
    const classes = useStyles()
    const tooltipComponent = (
      <CustomSwitch
        ref={ref}
        disableRipple
        classes={{ root: cn({ [classes.noSpace]: disableGutters }) }}
        {...props}
      />
    )

    return tooltip ? (
      <Tooltip title={tooltip} placement={tooltipPlacement} enterDelay={500}>
        {tooltipComponent}
      </Tooltip>
    ) : (
      tooltipComponent
    )
  },
)

Switch.propTypes = {
  disableGutters: PropTypes.bool,
}

Switch.displayName = 'Switch'
export default Switch

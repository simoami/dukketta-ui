import React from 'react'
import { withStyles } from '@material-ui/core/styles'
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
      color: theme.palette.common.white,
    },
    '&$checked + $track': {
      opacity: 1,
      backgroundColor: '#09C199', // theme.palette.secondary.main
    },
  },
  checked: {},
  track: {
    boxShadow: 'none',
    borderRadius: 34 / 2,
  },
  thumb: {
    width: 14,
    height: 14,
    boxShadow: 'none',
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
    },
  },
}))(MuiSwitch)

const Switch = React.forwardRef(
  ({ tooltip, tooltipPlacement, ...props }, ref) => {
    const tooltipComponent = (
      <CustomSwitch
        ref={ref}
        classes={
          {
            // switchBase: classes.switchBase,
            // track: classes.track,
            // thumb: classes.thumb,
            // thumbChecked: classes.thumbChecked,
            // checked: classes.checked
          }
        }
        disableRipple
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
  }
)

Switch.propTypes = {}

export default Switch

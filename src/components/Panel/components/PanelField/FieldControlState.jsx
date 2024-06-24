import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles, CircularProgress, withStyles, Tooltip } from '@material-ui/core'
import CheckIcon from '@material-ui/icons/Check'
import WarningIcon from '@material-ui/icons/ReportProblemOutlined'
import { green, red } from '@material-ui/core/colors'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    position: 'relative',
    flexShrink: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fixed: {
    width: 36,
  },
  error: {
    display: 'flex',
    color: theme.palette.error.light,
    animation: '$pulsate 1s ease 0s infinite normal none running',
  },
  saved: {
    color: green[600],
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    animation: '$fadeout 0.3s ease 2s 1 normal forwards running',
  },
  '@keyframes fadeout': {
    '0%': { opacity: 1 },
    '100%': { opacity: 0 },
  },
  '@keyframes pulsate': {
    '0%': { transform: 'scale(1)' },
    '50%': { transform: 'scale(1.3)' },
    '100%': { transform: 'scale(1)' },
  },
}))

const LightTooltip = withStyles((theme) => ({
  tooltip: {
    backgroundColor: theme.palette.common.white,
    color: theme.palette.error.main,
    boxShadow: theme.shadows[1],
    border: `1px solid ${red[400]}`,
    // fontSize: theme.typography.body2.fontSize,
    padding: theme.spacing(0.5, 1),
  },
  arrow: {
    '&:before': {
      color: red[400],
    },
  },
}))(Tooltip)

export const FieldControlState = ({ flexibleControlStateSize, error, isSaved, isSaving }) => {
  const classes = useStyles()
  const title = error && typeof error === 'object' ? error.message : error
  return (
    <div className={cn(classes.root, { [classes.fixed]: !flexibleControlStateSize })}>
      {error && (
        <div className={classes.error}>
          <LightTooltip title={title} arrow open placement="bottom-end">
            <WarningIcon />
          </LightTooltip>
        </div>
      )}
      {isSaving && (
        <CircularProgress disableShrink size={16} />
      )}
      {isSaved && !isSaving && (
        <div className={classes.saved}>
          <CheckIcon />
        </div>
      )}
    </div>
  )
}

FieldControlState.propTypes = {
  flexibleControlStateSize: PropTypes.bool,
  error: PropTypes.oneOfType([
    PropTypes.object,
    PropTypes.string,
  ]),
  isSaving: PropTypes.bool,
  isSaved: PropTypes.bool,
}

import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core'
import { red, indigo } from '@material-ui/core/colors'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'inline-block',
    height: 18,
    minWidth: 20,
    lineHeight: '18px',
    borderRadius: 20,
    padding: theme.spacing(0, 0.75),
    fontSize: '75%',
    fontWeight: theme.typography.fontWeightMedium,
    textAlign: 'center',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    color: theme.palette.common.white,
    background: theme.palette.text.secondary,
    transition: 'background 100ms linear',
  },
  marginLeft: {
    marginLeft: theme.spacing(1),
  },
  marginRight: {
    marginRight: theme.spacing(1),
  },
  large: {
    fontSize: '85%',
    padding: theme.spacing(0.25, 1),
  },
  neutralPriority: {
    color: '#425a6f',
    backgroundColor: '#e3e7ea',
  },
  neutralPrioritySolid: {
    background: '#425a70',
  },
  newPriority: {
    color: '#bf0e08',
    backgroundColor: '#fae2e2',
  },
  newPrioritySolid: {
    background: red[400],
  },
  strongPriority: {
    color: '#37248f',
    backgroundColor: '#eae7f8',
  },
  strongPrioritySolid: {
    background: indigo[400],
  },
  highlightPriority: {
    color: '#00783e',
    background: '#d4eee2',
  },
  highlightPrioritySolid: {
    background: '#3ea774', // teal[400],
  },
  warningPriority: {
    color: '#7e6416',
    background: '#fbe6a1',
  },
  warningPrioritySolid: {
    color: '#7e6514',
    background: '#f7d154',
  },
  square: {
    borderRadius: theme.shape.borderRadius,
  },
  caps: {
    textTransform: 'uppercase',
  },
}))
const Badge = ({ className, text, size = 'small', priority = 'neutral', square, solid, caps, marginLeft, marginRight, ...props }) => {
  const classes = useStyles()
  const priorityClassName = `${priority}Priority${solid ? 'Solid' : ''}`

  return (
    <span
      className={cn(classes.root, classes[priorityClassName], {
        [classes.square]: square,
        [classes.large]: size === 'large',
        [classes.caps]: caps,
        [classes.marginLeft]: marginLeft,
        [classes.marginRight]: marginRight,
      }, className)} {...props}
    >
      {text}
    </span>
  )
}

Badge.propTypes = {
  className: PropTypes.string,
  text: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  size: PropTypes.oneOf(['small', 'large']),
  priority: PropTypes.oneOf(['neutral', 'strong', 'new', 'highlight', 'warning']),
  square: PropTypes.bool,
  solid: PropTypes.bool,
  marginLeft: PropTypes.bool,
  marginRight: PropTypes.bool,
}

export default Badge

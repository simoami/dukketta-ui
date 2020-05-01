import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core'

const useStyles = makeStyles(theme => ({
  cell: {
    display: 'flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    minWidth: 70,
    lineHeight: 1.6,
    padding: theme.spacing(0.5, 1, 0.5, 1),
    flexShrink: 0,
  },
  cellInner: {
    flex: 1,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  variantTitle: {
    ...theme.typography.body2,
    backgroundColor: theme.palette.common.white,
    paddingRight: theme.spacing(2),
    position: 'sticky',
    left: 0,
  },
  variantNumeric: {
    ...theme.typography.number,
  },
  left: {
    justifyContent: 'flex-start',
    textAlign: 'left',
  },
  center: {
    justifyContent: 'center',
    textAlign: 'center',
  },
  right: {
    justifyContent: 'flex-end',
    textAlign: 'right',
  },
  fakeShadow: {
    width: theme.spacing(1),
    position: 'absolute',
    pointerEvents: 'none',
    left: '100%',
    height: '100%',
    top: 0,
    background: 'linear-gradient(90deg,rgba(171,181,186,.1),transparent)',
    borderLeft: '1px solid rgba(171,181,186,.4)',
  },
}))

const Cell = ({ className, style, children, variant = 'numeric', align, width, noShadow, ...props }) => {
  const classes = useStyles()
  return (
    <div
      className={cn(classes.cell, classes[align], className, 'cell', {
        [classes.variantTitle]: variant === 'title',
        [classes.variantNumeric]: variant === 'numeric',
      })} style={{ ...style, width }} {...props}
    >
      <div className={classes.cellInner}>{children}</div>
      {variant === 'title' && !noShadow ? (<div className={classes.fakeShadow} />) : null}
    </div>
  )
}

Cell.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  align: PropTypes.oneOf(['left', 'center', 'right']),
  variant: PropTypes.oneOf(['title', 'numeric']),
  noShadow: PropTypes.bool,
  width: PropTypes.number,
}

export default Cell

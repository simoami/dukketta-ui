import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core'
import { teal, red } from '@material-ui/core/colors'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'inline-block',
    position: 'relative',
    borderRadius: '50%',
    background: teal[400],
  },
  notEnabled: {
    background: red[400],
  },
}))

const CircleIndicator = ({ className, enabled = true, size = 14, color }) => {
  const classes = useStyles()
  const styles = color ? { background: color } : {}
  styles.width = size
  styles.height = size

  return (
    <div
      className={cn(classes.root, {
        [classes.notEnabled]: !enabled,
      }, className)} style={styles}
    />
  )
}

CircleIndicator.propTypes = {
  className: PropTypes.string,
  enabled: PropTypes.bool.isRequired,
  size: PropTypes.number.isRequired,
  color: PropTypes.string,
}

export default CircleIndicator

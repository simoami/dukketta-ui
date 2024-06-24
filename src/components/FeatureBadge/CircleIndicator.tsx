import React, { FC } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core'
import { teal, red } from '@material-ui/core/colors'

const useStyles = makeStyles(() => ({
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

interface CircleIndicatorProps {
  className?: string
  enabled?: boolean
  size?: number
  color?: string
}
type Styles = { background?: string; width?: number; height?: number }

const CircleIndicator: FC<CircleIndicatorProps> = ({
  className,
  enabled = true,
  size = 14,
  color,
}) => {
  const classes = useStyles()
  const styles: Styles = color ? { background: color } : {}
  styles.width = size
  styles.height = size

  return (
    <div
      className={cn(
        classes.root,
        {
          [classes.notEnabled]: !enabled,
        },
        className,
      )}
      style={styles}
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

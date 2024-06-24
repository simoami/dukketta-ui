import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core'
import cn from 'classnames'
import { FiChevronRight as ChevronRightIcon } from 'react-icons/fi'

const useStyle = makeStyles(theme => ({
  divider: {
    display: 'inline-flex',
    marginLeft: 6,
    color: theme.palette.grey[400],
    position: 'relative',
    top: -1,
  },
  isHover: {
    transform: 'rotate(90deg)',
    top: 0,
  },
}))

const Divider = ({ isLast, isHover }) => {
  const classes = useStyle()

  if (isLast) return null

  return (
    <span className={cn(classes.divider, { [classes.isHover]: isHover })}>
      <ChevronRightIcon size={18} />
    </span>
  )
}

Divider.propTypes = {
  isHover: PropTypes.bool,
  isLast: PropTypes.bool,
}
export default Divider

import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles, Divider } from '@material-ui/core'

const useStyles = makeStyles({
  tr: {
    display: 'table-row',
  },
  row: {
    display: 'flex',
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
  },
  interactive: {
    '&:hover': {
      backgroundColor: '#e9f7ee',
      '& div.cell': {
        backgroundColor: '#e9f7ee !important',
      },
    },
  },
  topDivider: {
    backgroundColor: 'rgba(171,181,186,.4)',
  },
  bottomDivider: {
    backgroundColor: '1px solid rgba(171,181,186,.4)',
  },
})

const Row = ({ className, children, interactive, topDivider, bottomDivider, ...props }) => {
  const classes = useStyles()
  return (
    <div className={cn(classes.th, className)} {...props}>
      {topDivider ? <Divider /> : null}
      <div className={cn(classes.row, { [classes.interactive]: interactive })}>
        {children}
      </div>
      {bottomDivider ? <Divider /> : null}
    </div>
  )
}

Row.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  topDivider: PropTypes.bool,
  bottomDivider: PropTypes.bool,
  interactive: PropTypes.bool,
}

export default Row

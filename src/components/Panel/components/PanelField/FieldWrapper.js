import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core'
import cn from 'classnames'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    borderBottom: `1px solid ${theme.palette.grey[300]}`,
    transition: 'background 0.15s ease 0s',
    padding: theme.spacing(2, 0, 2, 2),
    '&:last-child': {
      border: 0,
    },
  },
  column: {
    alignItems: 'stretch',
    flexDirection: 'column',
  },
  highlighted: {
    border: `1px  solid ${theme.palette.secondary.light}`,
  },
}))

export const FieldWrapper = ({ children, className, inline, highlighted, ...props }) => {
  const classes = useStyles()
  return (
    <div
      className={cn(classes.root, {
        [classes.column]: !inline,
        [classes.highlighted]: highlighted,
      }, className)}
      {...props}
    >
      {children}
    </div>
  )
}

FieldWrapper.propTypes = {
  className: PropTypes.string,
  inline: PropTypes.bool,
  highlighted: PropTypes.bool,
}

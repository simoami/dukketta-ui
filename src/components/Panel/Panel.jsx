import React from 'react'
import Paper from '@material-ui/core/Paper'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core'
import cn from 'classnames'
import { red } from '@material-ui/core/colors'

const useStyles = makeStyles(theme => ({
  root: {
    borderColor: theme.palette.grey[300],
    marginBottom: theme.spacing(2.5),
    boxShadow: theme.shadows[1],
  },
  noSpacing: {
    marginBottom: 0,
  },
  destructive: {
    borderColor: red[300],
  },
}))

export const Panel = ({ className, children, square, destructive, noSpacing, elevation = 1, ...props }) => {
  const classes = useStyles()
  return (
    <Paper className={cn(classes.root, { [classes.destructive]: destructive, [classes.noSpacing]: noSpacing }, className)} square={square} elevation={elevation} {...props}>
      {children}
    </Paper>
  )
}

Panel.propTypes = {
  noSpacing: PropTypes.bool,
  square: PropTypes.bool,
  destructive: PropTypes.bool,
  elevation: PropTypes.number, // elevation only applies when variant is elevation
}

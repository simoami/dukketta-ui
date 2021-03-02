import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core'

const useStyles = makeStyles(theme => ({
  crumb: {
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    fontSize: 18,
    color: theme.palette.text.primary,
    paddingRight: theme.spacing(1),
    cursor: 'pointer',
    '& > span': {
      transition: '0.1s all ease',
    },
    '&:hover': {
      color: theme.palette.secondary.main,
    },
  },
}))

const Crumb = ({ children }) => {
  const classes = useStyles()
  return (
    <div className={classes.crumb}>{children}</div>
  )
}

Crumb.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
}

export default Crumb

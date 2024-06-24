import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core'

const useStyles = makeStyles(theme => ({
  root: {
    position: 'sticky',
    top: 0,
    zIndex: theme.zIndex.drawer + HEADER_Z_INDEX_OFFSET,
    padding: theme.spacing(2.5, 3.75),
    borderBottom: `1px solid ${theme.palette.divider}`,
    background: theme.palette.common.white,
  },
}))

const HEADER_Z_INDEX_OFFSET = 5

const SettingsHeader = ({ children, ...props }) => {
  const classes = useStyles()
  return (
    <div className={classes.root} {...props}>{children}</div>
  )
}

SettingsHeader.propTypes = {
  children: PropTypes.node,
}

export default SettingsHeader

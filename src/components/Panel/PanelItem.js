import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles, Box } from '@material-ui/core'

const useStyles = makeStyles(theme => ({
  root: {
    // display: 'flex',
    // justifyContent: 'space-between',
    boxSizing: 'border-box',
    minWidth: 0,
    margin: 0,
    padding: theme.spacing(2),
    borderBottom: `1px solid ${theme.palette.grey[300]}`,
    '&:last-child': {
      border: 0,
    },
  },
  noPadding: {
    padding: 0,
  },
}))

export const PanelItem = ({ className, disablePadding, flex, flexDirection = 'column', children, ...props }) => {
  const classes = useStyles()
  const flexProps = flex ? { display: 'flex', alignItems: 'center', flexDirection } : {}

  return (
    <Box className={cn(classes.root, { [classes.noPadding]: disablePadding }, className)} {...flexProps} {...props}>
      {children}
    </Box>
  )
}

PanelItem.propTypes = {
  className: PropTypes.string,
  disablePadding: PropTypes.bool,
  flex: PropTypes.bool,
  flexDirection: PropTypes.string,
}

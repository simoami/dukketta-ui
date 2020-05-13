import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core'
import { PanelItem } from '../../PanelItem'

const useStyles = makeStyles(theme => ({
  root: {
    color: theme.standards.colors.gray[800],
    fontSize: theme.typography.pxToRem(14),
  },
}))

export const PanelFooter = ({ children, className, disablePadding, ...props }) => {
  const classes = useStyles()

  return (
    <PanelItem className={cn(classes.root, className)} {...props}>
      {children}
    </PanelItem>
  )
}

PanelFooter.propTypes = {
  className: PropTypes.string,
  disablePadding: PropTypes.bool,
  flex: PropTypes.bool,
  flexDirection: PropTypes.string,
}

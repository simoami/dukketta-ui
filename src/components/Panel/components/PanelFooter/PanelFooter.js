import React from 'react'
import { makeStyles } from '@material-ui/core'

const useStyles = makeStyles(theme => ({
  root: {
    color: theme.standards.colors.gray[800],
    fontSize: theme.typography.pxToRem(14),
  },
}))

export const PanelFooter = ({ children }) => {
  const classes = useStyles()
  return (
    <div className={classes.root}>
      {children}
    </div>
  )
}

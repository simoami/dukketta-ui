import React from 'react'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core'
import { Trans } from 'react-i18next'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    // minHeight: 70,
  },
  cell: {
    ...theme.typography.caption,
    fontWeight: theme.typography.fontWeightMedium,
    padding: theme.spacing(1),
    '&:last-child': {
      paddingRight: theme.spacing(2),
    },
    '&:first-child': {
      paddingLeft: theme.spacing(3),
    },
  },
  nameColumn: {
    flex: 2,
  },
  shareColumn: {
    minWidth: 120,
    [theme.breakpoints.down('xs')]: {
      display: 'none',
    },
  },
  forecastColumn: {
    textAlign: 'center',
    minWidth: 100,
    [theme.breakpoints.down('xs')]: {
      display: 'none',
    },
  },
  valueColumn: {
    // flex: 1,
    minWidth: 100,
  },
  actionsColumn: {
    width: 120,
  },
}))

export const ProjectHeader = () => {
  const classes = useStyles()
  return (
    <div className={classes.root}>
      <div className={cn(classes.cell, classes.nameColumn)}>Name</div>
      <div className={cn(classes.cell, classes.shareColumn)}>Collaborators</div>
      <div className={cn(classes.cell, classes.forecastColumn)}><Trans i18nKey="project.forecastYears" /></div>
      <div className={cn(classes.cell, classes.actionsColumn)} />
    </div>
  )
}

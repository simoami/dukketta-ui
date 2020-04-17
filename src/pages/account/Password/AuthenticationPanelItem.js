import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { red, green } from '@material-ui/core/colors'
import { makeStyles, Typography } from '@material-ui/core'

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    boxSizing: 'border-box',
    minWidth: 0,
    margin: 0,
    padding: theme.spacing(2),
    borderBottom: `1px solid ${theme.palette.grey[300]}`,
    ...theme.typography.body1,
    '&:last-child': {
      border: 0,
    },
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    flex: '1 1 0%',
  },
  title: {
    flex: '1 1 0%',
  },
  description: {
    lineHeight: 1.5,
    marginTop: theme.spacing(2),
  },
  actions: {
    display: 'grid',
    gridAutoFlow: 'column',
    gap: 8,
  },
  status: {
    display: 'inline-block',
    position: 'relative',
    height: 14,
    width: 14,
    marginRight: theme.spacing(1),
    borderRadius: '50%',
    background: red[500],
  },
  statusOn: {
    background: green[300],
  },
}))

const AuthenticationStatus = ({ status }) => {
  const classes = useStyles()
  return <div className={cn(classes.status, { [classes.statusOn]: status })} />
}

const AuthenticationPanelItem = ({ title, description, status, actions }) => {
  const classes = useStyles()
  return (
    <div className={classes.root}>
      <div className={classes.header}>
        <div className={classes.title}>
          <AuthenticationStatus status={status} />
          <Typography variant="h6" component="span">{title}</Typography>
        </div>
        <div className={classes.actions}>
          {actions}
        </div>
      </div>
      <div className={classes.description}>{description}</div>
    </div>
  )
}

AuthenticationPanelItem.propTypes = {
  title: PropTypes.oneOfType([
    PropTypes.element,
    PropTypes.string,
  ]),
  description: PropTypes.oneOfType([
    PropTypes.element,
    PropTypes.string,
  ]),
  status: PropTypes.bool,
  actions: PropTypes.node,
}

export default AuthenticationPanelItem

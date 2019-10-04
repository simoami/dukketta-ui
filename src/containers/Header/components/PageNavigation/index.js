/**
 * PageNavigation
 */

import React from 'react'
import { FormattedMessage } from 'react-intl'
import Button from '@material-ui/core/Button'
import { matchPath, NavLink } from 'react-router-dom'
import { withStyles } from '@material-ui/core/styles'
import { lighten } from '@material-ui/core/styles/colorManipulator'
import classnames from 'classnames'
/* component styles */

const styles = theme => ({
  root: {
    display: 'flex',
    alignItems: 'stretch',
  },
  button: {
    color: theme.palette.common.white,
    borderRadius: 0,
    '&:not(.active)': {
      opacity: 0.6,
      '& span': {
        borderBottomColor: 'transparent',
      },
    },
    '&:hover': {
      opacity: 1,
      backgroundColor: 'rgba(0,0,0,0.3)',
    },
  },
  label: {
    // borderBottom: `2px solid ${theme.palette.secondary.main}`,
    '&:after': {
      content: '""',
      width: 0,
      height: 3,
      backgroundColor: theme.palette.secondary.main,
      position: 'absolute',
      bottom: 8,
      borderRadius: 3,
      transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.cinematic,
        duration: theme.transitions.duration.short,
      }),
    },
    '.active &:after, $button:hover &:after': {
      width: '84%',
    },
  },
  active: {
    backgroundColor: lighten(theme.palette.background.default, 0.08), // 'rgba(255, 255, 255, 0.12)',
  },
})

const AdapterNavLink = React.forwardRef((props, ref) => (
  <NavLink innerRef={ref} {...props} />
))
AdapterNavLink.displayName = 'AdapterNavLink'

function PageNavigation ({ className, classes, ...rest }) {
  const isProjectsTabActive = (match, location) => {
    const isEntity = matchPath(location.pathname, {
      path: '/entities/:id',
      exact: false,
      strict: false,
    })
    const isFlow = matchPath(location.pathname, {
      path: '/flows/:id',
      exact: false,
      strict: false,
    })
    return !!(match || isEntity || isFlow)
  }

  return (
    <div className={classnames(classes.root, className)} {...rest}>
      {/* <Button component={AdapterNavLink} to="/dashboard" classes={{root: classes.button, label: classes.label}}>
        <FormattedMessage id="navigation.dashboard" />
      </Button> */}
      <Button
        component={AdapterNavLink}
        to="/projects"
        isActive={isProjectsTabActive}
        classes={{ root: classes.button, label: classes.label }}
      >
        <FormattedMessage id="navigation.projects" />
      </Button>
      <Button
        component={AdapterNavLink}
        to="/reports"
        classes={{ root: classes.button, label: classes.label }}
      >
        <FormattedMessage id="navigation.reports" />
      </Button>
    </div>
  )
}

export default withStyles(styles)(PageNavigation)

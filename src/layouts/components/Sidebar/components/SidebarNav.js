import React, { forwardRef } from 'react'
import { NavLink as RouterLink } from 'react-router-dom'
import cn from 'classnames'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { List, ListItem, Button, colors } from '@material-ui/core'

const useStyles = makeStyles(theme => ({
  root: {},
  item: {
    display: 'flex',
    paddingTop: 0,
    paddingBottom: 0,
  },
  button: {
    color: colors.blueGrey[800],
    padding: '10px 8px',
    justifyContent: 'flex-start',
    textTransform: 'none',
    letterSpacing: 0,
    width: '100%',
    fontWeight: theme.typography.body2.fontWeight,
    fontSize: theme.typography.body2.fontSize,
    // fontWeight: theme.typography.fontWeightMedium,
  },
  icon: {
    color: theme.palette.icon,
    display: 'flex',
    alignItems: 'center',
    marginLeft: 0,
    marginRight: theme.spacing(1),
    '& > *:first-child': {
      fontSize: theme.typography.pxToRem(24),
    },
  },
  active: {
    backgroundColor: theme.palette.secondary.main,
    // color: theme.palette.secondary.dark,
    // fontWeight: theme.typography.fontWeightMedium,
    color: theme.palette.common.white,
    '&:hover,&:focus': {
      backgroundColor: theme.palette.secondary.dark,
    },
    '& $icon': {
      color: theme.palette.common.white,
    },
  },
}))

const CustomRouterLink = forwardRef((props, ref) => (
  <RouterLink
    ref={ref}
    style={{ flexGrow: 1 }}
    {...props}
  />
))
CustomRouterLink.displayName = 'CustomRouterLink'

const SidebarNav = ({ pages, className, ...rest }) => {
  const classes = useStyles()

  return (
    <List
      {...rest}
      disablePadding
      className={cn(classes.root, className)}
    >
      {
        pages.map((page, index) => (
          <ListItem
            className={classes.item}
            disableGutters
            key={`sidebar-link-${index}`}
          >
            <Button
              className={classes.button}
              classes={{ startIcon: classes.icon }}
              startIcon={page.icon}
              onClick={page.onClick}
              {...page.href ? {
                to: page.href,
                component: CustomRouterLink,
                activeClassName: classes.active,
                exact: page.exact,
              } : {}}
            >
              {page.title}
            </Button>
          </ListItem>
        ))
      }
    </List>
  )
}

SidebarNav.propTypes = {
  className: PropTypes.string,
  pages: PropTypes.array.isRequired,
}

export default SidebarNav

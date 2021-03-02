import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles, withStyles } from '@material-ui/core'
import cn from 'classnames'

const useStyles = makeStyles(theme => ({
  root: {
    fontSize: 14,
    marginTop: -theme.spacing(4),
  },
}))
export const SettingsPageHeader = ({ icon, title, action, tabs, noTitleStyles, ...props }) => {
  const classes = useStyles()
  return (
    <div className={classes.root} {...props}>
      <TitleAndActions>
        {icon && <Icon>{icon}</Icon>}
        {title && (
          <Title tabs={tabs} styled={noTitleStyles}>
            {title}
          </Title>
        )}
        {action && <Action tabs={tabs}>{action}</Action>}
      </TitleAndActions>

      {tabs && <div>{tabs}</div>}
    </div>
  )
}

SettingsPageHeader.propTypes = {
  icon: PropTypes.node,
  title: PropTypes.node.isRequired,
  action: PropTypes.node,
  tabs: PropTypes.node,
  // Disables font styles in the title. Allows for more custom titles.
  noTitleStyles: PropTypes.bool,
}

const TitleAndActions = withStyles({
  root: {
    display: 'flex',
    alignItems: 'center',
  },
})(function TitleAndActions({ classes, children, ...props }) { return <div className={classes.root} {...props}>{children}</div> })

const Title = withStyles(theme => ({
  root: {
    flex: 1,
    margin: theme.spacing(4, 0),
  },
  withTabs: {
    margin: theme.spacing(4, 0, 2),
  },
  noStyle: {
    ...theme.typography.h5,
  },
}))(function Title({ classes, styled, tabs, children, ...props }) { return <h5 className={cn(classes.root, { [classes.noStyle]: !styled, [classes.withTabs]: tabs })} {...props}>{children}</h5> })

const Icon = withStyles(theme => ({
  root: {
    marginRight: theme.spacing(1),
  },
}))(function Icon({ classes, children, ...props }) { return <div className={classes.root} {...props}>{children}</div> })

const Action = withStyles(theme => ({
  withTabs: {
    marginTop: theme.spacing(2),
  },
}))(function Icon({ classes, tabs, children, ...props }) { return <div className={cn({ [classes.withTabs]: tabs })} {...props}>{children}</div> })

export default SettingsPageHeader

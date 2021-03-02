import React from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core'
import SettingsNavItem from './settingsNavItem'

const NavSection = withStyles(theme => ({
  root: {
    marginBottom: theme.spacing(2.5),
  },
}))(function NavSection({ classes, children, ...props }) { return <div className={classes.root} {...props}>{children}</div> })

const SettingsHeading = withStyles(theme => ({
  root: {
    color: theme.palette.text.secondary,
    fontSize: 12,
    fontWeight: theme.typography.fontWeightMedium,
    textTransform: 'uppercase',
    marginBottom: theme.spacing(2.5),
  },
}))(function SettingsHeading({ classes, children, ...props }) { return <div className={classes.root} {...props}>{children}</div> })

const SettingsNavigation = (props) => {
  const { /* organization, project, name, */ navigationObjects } = props

  return navigationObjects.map(config => (
    <NavSection key={config.name} data-test-id={config.name}>
      <SettingsHeading>{config.name}</SettingsHeading>
      {config.items.map(({ path, title, index, show, badge, id, recordAnalytics }) => {
        if (typeof show === 'function' && !show(props)) {
          return null
        }
        if (typeof show !== 'undefined' && !show) {
          return null
        }
        const badgeResult = typeof badge === 'function' ? badge(props) : null
        const to = path
        // const to = replaceRouterParams(path, {
        //   ...(organization ? { orgId: organization.slug } : {}),
        //   ...(project ? { projectId: project.slug } : {}),
        // })

        const handleClick = () => {
          // only call the analytics event if the URL is changing
          // if (recordAnalytics && to !== window.location.pathname) {
          //   trackAnalyticsEvent({
          //     organization_id: organization && organization.id,
          //     project_id: project && project.id,
          //     eventName: 'Sidebar Item Clicked',
          //     eventKey: 'sidebar.item_clicked',
          //     sidebar_item_id: id,
          //     dest: path,
          //   });
          // }
        }

        return (
          <SettingsNavItem
            key={title}
            to={to}
            label={title}
            index={index}
            badge={badgeResult}
            id={id}
            onClick={handleClick}
          />
        )
      })}
    </NavSection>
  ))
}

SettingsNavigation.propTypes = {
  organization: PropTypes.object,
  project: PropTypes.object,
  name: PropTypes.string,
  navigationObjects: PropTypes.arrayOf(PropTypes.object),
}

export default SettingsNavigation

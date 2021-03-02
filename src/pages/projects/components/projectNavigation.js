import React from 'react'
import PropTypes from 'prop-types'
import { Chip, withStyles } from '@material-ui/core'
import ProjectNavItem from './projectNavItem'

const NavSection = withStyles(theme => ({
  root: {
    marginBottom: theme.spacing(2.5),
  },
}))(function NavSection({ classes, children, ...props }) { return <div className={classes.root} {...props}>{children}</div> })

const ProjectHeading = withStyles((theme) => ({
  root: {
    color: theme.palette.text.secondary,
    fontSize: 12,
    fontWeight: theme.typography.fontWeightMedium,
    textTransform: 'uppercase',
    marginBottom: theme.spacing(2.5),
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  action: {
    borderRadius: 4,
    width: 40,
    height: 22,
    '& svg': {
      margin: 0,
      width: 14,
      height: 14,
    },
    '& span': {
      display: 'none',
    },
  },
}))(function ProjectHeading({ classes, children, action, ...props }) {
  return (
    <div className={classes.root} {...props}>
      {children}
      {action ? (
        <div className={classes.action}>
          <Chip
            size="small"
            color="secondary"
            icon={action.icon}
            onClick={action.onClick}
            label=""
            className={classes.action}
          />
        </div>
      ) : null}
    </div>
  )
})

const ComponentWrapper = withStyles(theme => ({
  root: {
    marginLeft: -30,
    marginRight: -theme.spacing(2),
  },
}))(function ComponentWrapper({ classes, children, ...props }) { return <div className={classes.root} {...props}>{children}</div> })

const ProjectNavigation = (props) => {
  const { /* organization, project, name, */ navigationObjects } = props

  return navigationObjects.map(config => (
    <NavSection key={config.id} data-test-id={config.id}>
      {config.name ? <ProjectHeading action={config.action}>{config.name}</ProjectHeading> : null}
      {config.items.map(({ path, title, index, show, badge, id, component, recordAnalytics }) => {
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

        if (component) {
          return <ComponentWrapper key={id}>{component}</ComponentWrapper>
        }

        return (
          <ProjectNavItem
            key={id}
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

ProjectNavigation.propTypes = {
  organization: PropTypes.object,
  project: PropTypes.object,
  name: PropTypes.string,
  navigationObjects: PropTypes.arrayOf(PropTypes.object),
}

export default ProjectNavigation

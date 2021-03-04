import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { Link, useParams } from 'react-router-dom'
import { withStyles, makeStyles } from '@material-ui/core'
import { BreadcrumbConsumer } from 'core/contexts/BreadcrumbContext'
import Crumb from './crumbs/crumb'
import Divider from './divider'
import ProjectCrumb from './crumbs/ProjectCrumb'
import FlowCrumb from './crumbs/FlowCrumb'

// import OrganizationCrumb from 'app/views/settings/components/settingsBreadcrumb/organizationCrumb';
// import ProjectCrumb from 'app/views/settings/components/settingsBreadcrumb/projectCrumb';
// import SentryTypes from 'app/sentryTypes';
// import SettingsBreadcrumbActions from 'app/actions/settingsBreadcrumbActions';
// import SettingsBreadcrumbStore from 'app/stores/settingsBreadcrumbStore';
// import TeamCrumb from 'app/views/settings/components/settingsBreadcrumb/teamCrumb';
// import recreateRoute from 'app/utils/recreateRoute';

const MENUS = {
  // Organization: OrganizationCrumb,
  // Project: ProjectCrumb,
  // Team: TeamCrumb,
  flow: FlowCrumb,
  project: ProjectCrumb,
}

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
  },
}))

const ProjectBreadcrumb = (props) => {
  const { className } = props
  const classes = useStyles()
  const params = useParams()

  return (
    <BreadcrumbConsumer>
      {({ crumbs }) => (
        <div className={cn(classes.root, className)}>
          {crumbs.map((crumb, i) => {
            if (!crumb.name) {
              return null
            }
            const pathTitle = crumb.name
            const isLast = i === crumbs.length - 1
            const createMenu = MENUS[crumb.id]
            const Menu = typeof createMenu === 'function' && createMenu
            const hasMenu = !!Menu
            const CrumbPicker = hasMenu
              ? Menu
              : () => (
                <Crumb>
                  <CrumbLink to={crumb.match.path}>
                    {pathTitle || crumb.name}{' '}
                  </CrumbLink>
                  <Divider isLast={isLast} />
                </Crumb>
              )

            return (
              <CrumbPicker
                key={`${crumb.name}:${crumb.path}`}
                crumbs={crumbs}
                params={params}
                crumb={crumb}
                isLast={isLast}
              />
            )
          })}
        </div>
      )}
    </BreadcrumbConsumer>
  )
}

ProjectBreadcrumb.propTypes = {
  className: PropTypes.string,
}

export default ProjectBreadcrumb

// export default createReactClass({
//   displayName: 'ConnectedSettingsBreadcrumb',
//   mixins: [Reflux.connect(SettingsBreadcrumbStore, 'pathMap')],
//   render() {
//     return <SettingsBreadcrumb {...this.props} {...this.state} />
//   },
// })

const CrumbLink = withStyles(theme => ({
  root: {
    display: 'block',
    '&.focus-visible': {
      outline: 'none',
      boxShadow: `${theme.palette.secondary.main} 0 2px 0`,
    },
    color: theme.palette.text.primary,
    '&:hover': {
      color: theme.palette.secondary.main,
    },
  },
}))(function CrumbLink({ classes, children, ...props }) { return <Link className={classes.root} {...props}>{children}</Link> })

export { CrumbLink }

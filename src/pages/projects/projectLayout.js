import React from 'react'
import PropTypes from 'prop-types'
import { Main as MainLayout } from 'layouts'
import ProjectBreadcrumb from 'pages/projects/components/projectBreadcrumb'
import ProjectNavigation from './projectNavigation'

const ProjectLayout = ({ children, params, route, routes, ...props }) => {
  const childProps = children && React.isValidElement(children) ? children.props : props
  const childRoutes = childProps.routes || routes || []
  const childRoute = childProps.route || route || {}

  return (
    <MainLayout
      {...props}
      headerContent={
        <ProjectBreadcrumb
          style={{ flex: 1 }}
          params={params}
          routes={childRoutes}
          route={childRoute}
        />
      }
      renderNavigation={() => <ProjectNavigation {...props} />}
    >
      {children}
    </MainLayout>
  )
}

ProjectLayout.propTypes = {
  route: PropTypes.object,
  // router: PropTypes.object,
  routes: PropTypes.array,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
}

export default ProjectLayout

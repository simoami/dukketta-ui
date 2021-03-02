import React from 'react'
import PropTypes from 'prop-types'
import { Main as MainLayout } from 'layouts'
import ProjectNavigation from './projectNavigation'

const ProjectLayout = ({ children, ...props }) => {
  return (
    <MainLayout
      {...props}
      renderNavigation={() => <ProjectNavigation {...props} />}
    >
      {children}
    </MainLayout>
  )
}

ProjectLayout.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
}

export default ProjectLayout

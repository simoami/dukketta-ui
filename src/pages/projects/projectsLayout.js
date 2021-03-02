import React from 'react'
import PropTypes from 'prop-types'
import { Wide as WideLayout } from 'layouts'

const ProjectsLayout = ({ children, ...props }) => {
  return (
    <WideLayout
      {...props}
      // renderNavigation={() => <ProjectNavigation {...props} />}
    >
      {children}
    </WideLayout>
  )
}

ProjectsLayout.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
}

export default ProjectsLayout

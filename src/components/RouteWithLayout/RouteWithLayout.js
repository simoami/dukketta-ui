import React from 'react'
import { Route } from 'react-router-dom'
import PropTypes from 'prop-types'

const RouteWithLayout = ({ layout: Layout, component: Component, children, ...rest }) => {
  return (
    <Route
      {...rest}
      render={matchProps => (
        <Layout>
          {Component
            ? <Component {...matchProps} />
            : children}
        </Layout>
      )}
    />
  )
}

RouteWithLayout.propTypes = {
  path: PropTypes.string,
  layout: PropTypes.elementType.isRequired,
  component: PropTypes.elementType,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
}

export default RouteWithLayout

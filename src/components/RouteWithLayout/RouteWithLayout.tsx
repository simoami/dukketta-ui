import React, { FC, ReactNode } from 'react'
import { Route } from 'react-router-dom'
import PropTypes from 'prop-types'

interface FCProps {
  layout?: any
  component?: any
  children?: ReactNode
}
const RouteWithLayout: FC<FCProps> = ({
  layout: Layout,
  component: Component,
  children,
  ...rest
}) => {
  return (
    <Route
      {...rest}
      render={(matchProps) => (
        <Layout>{Component ? <Component {...matchProps} /> : children}</Layout>
      )}
    />
  )
}

RouteWithLayout.propTypes = {
  layout: PropTypes.elementType.isRequired,
  component: PropTypes.elementType,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
}

export default RouteWithLayout

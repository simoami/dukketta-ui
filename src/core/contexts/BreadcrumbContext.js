import React, { useContext, createContext, useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { useLocation, matchPath } from 'react-router-dom'

const DEFAULT_MATCH_OPTIONS = { exact: true }
const NO_BREADCRUMB = 'NO_BREADCRUMB'

const BreadcrumbContext = createContext()

const BreadcrumbConsumer = BreadcrumbContext.Consumer

const humanize = (str) => str
  .replace(/^[\s_]+|[\s_]+$/g, '')
  .replace(/[_\s]+/g, ' ')
  .replace(/^[a-z]/, (m) => m.toUpperCase())

const getBreadcrumbMatch = ({
  currentSection,
  disableDefaults,
  excludePaths,
  location,
  pathSection,
  routes,
}) => {
  let breadcrumb
  // Check the optional `excludePaths` option in `options` to see if the
  // current path should not include a breadcrumb.
  const getIsPathExcluded = (path) => matchPath(pathSection, {
    path,
    exact: true,
    strict: false,
  })
  if (excludePaths && excludePaths.some(getIsPathExcluded)) {
    return NO_BREADCRUMB
  }

  // Loop through the route array and see if the user has provided a custom breadcrumb.
  routes.some(({ breadcrumb: userProvidedBreadcrumb, matchOptions, path, ...rest }) => {
    if (!path) {
      throw new Error('BreadcrumbContext: `path` must be provided in every route object')
    }

    const match = matchPath(pathSection, { ...(matchOptions || DEFAULT_MATCH_OPTIONS), path })

    // If user passed breadcrumb: null OR custom match options to suppress a breadcrumb
    // we need to know NOT to add it to the matches array
    // see: `if (breadcrumb !== NO_BREADCRUMB)` below.
    if ((match && userProvidedBreadcrumb === null) || (!match && matchOptions)) {
      breadcrumb = NO_BREADCRUMB
      return true
    }

    if (match) {
      // This covers the case where a user may be extending their react-router route
      // config with breadcrumbs, but also does not want default breadcrumbs to be
      // automatically generated (opt-in).
      if (!userProvidedBreadcrumb && disableDefaults) {
        breadcrumb = NO_BREADCRUMB
        return true
      }

      breadcrumb = {
        // Although we have a match, the user may be passing their react-router config object
        // which we support. The route config object may not have a `breadcrumb` param specified.
        // If this is the case, we should provide a default via `humanize`.
        breadcrumb: userProvidedBreadcrumb || currentSection,
        match,
        location,
        ...rest,
      }
      return true
    }
    return false
  })

  // User provided a breadcrumb prop, or we generated one above.
  if (breadcrumb) {
    return breadcrumb
  }

  // If there was no breadcrumb provided and user has disableDefaults turned on.
  if (disableDefaults) {
    return NO_BREADCRUMB
  }

  // If the above conditionals don't fire, generate a default breadcrumb based on the path.
  const name = pathSection === '/' ? 'Home' : humanize(currentSection)
  const match = matchPath(pathSection, { ...DEFAULT_MATCH_OPTIONS, path: pathSection })
  return {
    name,
    match,
    location,
  }
}

const getBreadcrumbs = (routes, location, options) => {
  const { pathname } = location
  const matches = []

  pathname
    .split('?')[0]
    // Split pathname into sections.
    .split('/')
    // Reduce over the sections and call `getBreadcrumbMatch()` for each section.
    .reduce((previousSection, currentSection, index) => {
      // Combine the last route section with the currentSection.
      // For example, `pathname = /1/2/3` results in match checks for
      // `/1`, `/1/2`, `/1/2/3`.
      const pathSection = !currentSection ? '/' : `${previousSection}/${currentSection}`

      // Ignore trailing slash or double slashes in the URL
      if (pathSection === '/' && index !== 0) {
        return ''
      }

      const breadcrumb = getBreadcrumbMatch({
        currentSection,
        location,
        pathSection,
        routes,
        ...options,
      })

      // Add the breadcrumb to the matches array
      // unless the user has explicitly passed.
      // { path: x, breadcrumb: null } to disable.
      if (breadcrumb !== NO_BREADCRUMB) {
        matches.push(breadcrumb)
      }

      return pathSection === '/' ? '' : pathSection
    }, '')

  return matches
}
const BreadcrumbProvider = ({ children, routes }) => {
  const [crumbs, setCrumbs] = useState([{ id: 'settings', title: 'Settings', path: '/settings' }])
  const location = useLocation()

  useEffect(() => {
    setCrumbs(getBreadcrumbs(routes, location, { excludePaths: ['/'] }))
  }, [routes, location])

  const context = {
    crumbs,
  }

  return (
    <BreadcrumbContext.Provider value={context}>
      {children}
    </BreadcrumbContext.Provider>
  )
}

BreadcrumbProvider.propTypes = {
  children: PropTypes.node.isRequired,
  routes: PropTypes.arrayOf(PropTypes.shape({
    path: PropTypes.string.isRequired,
  })).isRequired,
}

export { BreadcrumbProvider, BreadcrumbConsumer }

export const useBreadcrumbContext = () => {
  const context = useContext(BreadcrumbContext)
  if (!context) throw new Error('Missing BreadcrumbProvider.')
  return context
}

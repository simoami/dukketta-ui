import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import {
  BrowserRouter as Router, Switch, Redirect,
} from 'react-router-dom'
import { compose } from 'recompose'
import { Helmet } from 'react-helmet'
import { inject, Observer } from 'mobx-react'
import { QueryClient, QueryClientProvider } from 'react-query'
import { ReactQueryDevtools } from 'react-query/devtools'
import { getSubdomain } from 'core/helpers/common'
import Notifications from 'components/Notifications'
import ConfirmationDialog from 'components/ConfirmationDialog'
import RenameDialog from 'components/Dialogs/RenameDialog'
import Authenticated from 'components/Authenticated'
import { Wide as WideLayout } from 'layouts'
import RouteWithLayout from 'components/RouteWithLayout'
import Loadable from '@react-loadable/revised'
import ComponentLoader from 'components/ComponentLoader'
import { BreadcrumbProvider } from 'core/contexts/BreadcrumbContext'
import ProjectProvider from 'core/providers/project'
import AccountGate from '../../components/AccountGate'
import { routes as commonRoutes, redirects as commonRedirects } from './components/CommonRoutes'
import { routes as clientRoutes, redirects as clientRedirects } from './components/ClientRoutes'

import './styles/app.scss'

const NotFoundPage = Loadable({
  loader: () =>
    import(/* webpackChunkName: "not-found" */ 'pages/errors/NotFound'),
  loading: ComponentLoader,
})

const queryClient = new QueryClient()

const App = ({ loggedIn, getProfile }) => {
  const subdomain = getSubdomain()
  const isClientPage = subdomain !== 'app'
  const title = 'Dukketta' // this.props.routing.title
  // ? `${this.props.routing.title} | Dukketta`
  // : 'App name';
  const routes = isClientPage ? clientRoutes : commonRoutes
  const redirects = isClientPage ? clientRedirects : commonRedirects

  useEffect(() => {
    loggedIn && getProfile()
  }, [getProfile, loggedIn])

  return (
    <Observer>
      {() => (
        <Router>
          <BreadcrumbProvider routes={routes}>
            <ProjectProvider>
              <QueryClientProvider client={queryClient}>
                <Helmet title={String(title)} />
                {isClientPage ? (
                  <AccountGate>
                    <Switch>
                      {redirects.map((redirect, idx) => (
                        <Redirect key={idx} {...redirect} />
                      ))}
                      {routes.map((route) =>
                        route.secured ? (
                          <Authenticated key={route.name} {...route} />
                        ) : (
                          <RouteWithLayout key={route.name} {...route} />
                        )
                      )}
                      <RouteWithLayout layout={WideLayout} component={NotFoundPage} />
                    </Switch>
                  </AccountGate>
                ) : (
                  <Switch>
                    {redirects.map((redirect, idx) => (
                      <Redirect key={idx} {...redirect} />
                    ))}
                    {routes.map((route) =>
                      route.secured ? (
                        <Authenticated key={route.name} {...route} />
                      ) : (
                        <RouteWithLayout key={route.name} {...route} />
                      )
                    )}
                    <RouteWithLayout layout={WideLayout} component={NotFoundPage} />
                  </Switch>
                )}
                <ConfirmationDialog />
                <RenameDialog />
                <Notifications />
                <ReactQueryDevtools initialIsOpen={false} />
              </QueryClientProvider>
            </ProjectProvider>
          </BreadcrumbProvider>
        </Router>
      )}
    </Observer>
  )
}

App.propTypes = {
  loggedIn: PropTypes.bool,
  getProfile: PropTypes.func,
}

const mapStateToProps = stores => ({
  loggedIn: stores.authStore.loggedIn,
  getProfile: stores.userStore.getProfile,
})

export default compose(inject(mapStateToProps))(App)

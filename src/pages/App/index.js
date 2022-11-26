import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { BrowserRouter as Router, Switch, Redirect, Route } from 'react-router-dom'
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
import Analytics from 'components/Analytics'
// import AccountGate from '../../components/AccountGate'
import { routes as commonRoutes, redirects as commonRedirects } from './components/CommonRoutes'
import { routes as clientRoutes, redirects as clientRedirects } from './components/ClientRoutes'
import './styles/app.css'

const NotFoundPage = Loadable({
  loader: () => import(/* webpackChunkName: "not-found" */ 'pages/errors/NotFound'),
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

  useEffect(() => {
    loggedIn && getProfile()
  }, [getProfile, loggedIn])

  return (
    <Observer>
      {() => (
        <Router>
          <BreadcrumbProvider routes={routes}>
            <QueryClientProvider client={queryClient}>
              <Helmet title={String(title)} />
              {/* {isClientPage ? ( */}
              {/* <AccountGate> */}
              <Switch>
                {commonRedirects.map((redirect, idx) => (
                  <Redirect key={idx} {...redirect} />
                ))}

                {commonRoutes.map((route) =>
                  route.secured ? (
                    <Authenticated key={route.name} {...route} />
                  ) : (
                    <RouteWithLayout key={route.name} {...route} />
                  ),
                )}
                {clientRedirects.map((redirect, idx) => (
                  <Redirect key={idx} {...redirect} />
                ))}

                <Route path="/:tenantId" component={TenantRoutes} />
                {/* </AccountGate> */}
                {/* ) : ( */}
                {/* {commonRoutes.map((route) =>
                  route.secured ? (
                    <Authenticated key={route.name} {...route} />
                  ) : (
                    <RouteWithLayout key={route.name} {...route} />
                  ),
                )} */}
                <RouteWithLayout layout={WideLayout} component={NotFoundPage} />
              </Switch>
              {/* )} */}
              <ConfirmationDialog />
              <RenameDialog />
              <Notifications />
              <Analytics />
              <ReactQueryDevtools initialIsOpen={false} />
            </QueryClientProvider>
          </BreadcrumbProvider>
        </Router>
      )}
    </Observer>
  )
}

const TenantRoutes = ({ match: { params } }) => {
  return (
    <Switch>
      {clientRedirects.map((redirect, idx) => (
        <Redirect key={idx} {...redirect} />
      ))}

      {clientRoutes.map((route) => {
        const Component = route.secured ? Authenticated : RouteWithLayout
        return <Component key={route.name} {...route} />
      })}
      <RouteWithLayout layout={WideLayout} component={NotFoundPage} />
    </Switch>
  )
}

App.propTypes = {
  loggedIn: PropTypes.bool,
  getProfile: PropTypes.func,
}

const mapStateToProps = (stores) => ({
  loggedIn: stores.authStore.loggedIn,
  getProfile: stores.userStore.getProfile,
})

export default compose(inject(mapStateToProps))(App)

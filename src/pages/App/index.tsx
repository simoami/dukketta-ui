import { FC, lazy, Suspense } from 'react'
import { BrowserRouter as Router, Switch, Redirect, Route } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { Observer } from 'mobx-react'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import Notifications from '@/components/Notifications'
import ConfirmationDialog from '@/components/ConfirmationDialog'
import RenameDialog from '@/components/Dialogs/RenameDialog'
import Authenticated from '@/components/Authenticated'
import { Wide as WideLayout } from '@/layouts'
import RouteWithLayout from '@/components/RouteWithLayout'
import { BreadcrumbProvider } from '@/core/contexts/BreadcrumbContext'
import Loader from '@/components/Loader'
import Analytics from '@/components/Analytics'
import AccountGate from '../../components/AccountGate'
import { routes as commonRoutes, redirects as commonRedirects } from './components/CommonRoutes'
import { routes as clientRoutes, redirects as clientRedirects } from './components/ClientRoutes'
import './styles/app.css'

const NotFound = lazy(() => import(/* webpackChunkName: "not-found" */ '@/pages/errors/NotFound'))

interface AppProps {}

const App: FC<AppProps> = () => {
  const title = 'Dukketta' // this.props.routing.title
  // ? `${this.props.routing.title} | Dukketta`
  // : 'App name';
  const routes = [...commonRoutes, ...clientRoutes]

  return (
    <Router>
      <BreadcrumbProvider routes={routes}>
        <Helmet title={String(title)} />
        {/* {isClientPage ? ( */}
        <Suspense fallback={<Loader content="Loading component" active backdrop />}>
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
            <RouteWithLayout layout={WideLayout} component={NotFound} />
          </Switch>
        </Suspense>

        {/* )} */}
        <ConfirmationDialog />
        <RenameDialog />
        <Notifications />
        <Analytics />
        <ReactQueryDevtools initialIsOpen={false} />
      </BreadcrumbProvider>
    </Router>
  )
}

const TenantRoutes = ({ match: { params } }) => {
  return (
    <AccountGate>
      <Switch>
        {clientRedirects.map((redirect, idx) => (
          <Redirect key={idx} {...redirect} />
        ))}

        {clientRoutes.map((route) => {
          const Component = route.secured ? Authenticated : RouteWithLayout
          return <Component key={route.name} {...route} />
        })}
        <RouteWithLayout layout={WideLayout} component={NotFound} />
      </Switch>
    </AccountGate>
  )
}

App.propTypes = {}

export default App

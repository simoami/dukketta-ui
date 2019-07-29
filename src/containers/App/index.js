import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Redirect
} from 'react-router-dom';
import { compose } from 'recompose';
import Helmet from 'react-helmet';
import Loadable from 'react-loadable';
import { inject, Observer } from 'mobx-react';
import { getSubdomain } from 'core/helpers/common';

import ComponentLoader from 'components/ComponentLoader';

// global styles for entire app
import './styles/app.scss';

// Application containers
import Authenticated from 'containers/Authenticated';
import Unauthenticated from 'containers/Unauthenticated';
import Notifications from 'components/Notifications';
import AccountGate from '../../components/AccountGate';

const Dashboard = Loadable({
  loader: () =>
    import(/* webpackChunkName: "dashboard" */ 'containers/Dashboard'),
  loading: ComponentLoader
});

const Projects = Loadable({
  loader: () =>
    import(/* webpackChunkName: "projects" */ 'containers/Projects'),
  loading: ComponentLoader
});

const Project = Loadable({
  loader: () => import(/* webpackChunkName: "project" */ 'containers/Project'),
  loading: ComponentLoader
});

const Entity = Loadable({
  loader: () => import(/* webpackChunkName: "entity" */ 'containers/Entity'),
  loading: ComponentLoader
});

const Flow = Loadable({
  loader: () => import(/* webpackChunkName: "entity" */ 'containers/Flow'),
  loading: ComponentLoader
});

const Reports = Loadable({
  loader: () => import(/* webpackChunkName: "reports" */ 'containers/Reports'),
  loading: ComponentLoader
});

const Login = Loadable({
  loader: () => import(/* webpackChunkName: "login" */ 'containers/Login'),
  loading: ComponentLoader
});

// const Signup = Loadable({
//   loader: () => import(/* webpackChunkName: "signup" */ 'containers/Signup'),
//   loading: ComponentLoader
// });

const RecoverPassword = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "recover-password" */ 'containers/RecoverPassword'
    ),
  loading: ComponentLoader
});

const ResetPassword = Loadable({
  loader: () =>
    import(/* webpackChunkName: "reset-password" */ 'containers/ResetPassword'),
  loading: ComponentLoader
});

const NotFound = Loadable({
  loader: () =>
    import(/* webpackChunkName: "not-found" */ 'containers/NotFound'),
  loading: ComponentLoader
});

const Account = Loadable({
  loader: () => import(/* webpackChunkName: "account" */ 'containers/Account'),
  loading: ComponentLoader
});

const ProfileVerified = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "profile-verified" */ 'containers/ProfileVerified'
    ),
  loading: ComponentLoader
});

const AccountSelection = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "account-selection" */ 'containers/AccountSelection'
    ),
  loading: ComponentLoader
});

const App = ({ loggedIn, loggingIn, loadingProfile, getProfile }) => {
  const subdomain = getSubdomain();
  const isAppPage = subdomain === 'app';

  const title = 'Dukketta'; //this.props.routing.title
  // ? `${this.props.routing.title} | Dukketta`
  // : 'App name';

  useEffect(() => {
    loggedIn && getProfile();
  }, []);

  // TODO return loading mask
  if (loggingIn || loadingProfile) return null;

  return (
    <Observer>
      {() => (
        <Router>
          <React.Fragment>
            {isAppPage && (
              <Switch>
                <Redirect exact from="/" to="/select-account" />
                <Authenticated
                  path="/select-account"
                  component={AccountSelection}
                />
                <Unauthenticated path="/login" component={Login} />
                {/* <Unauthenticated path="/signup" component={Signup} /> */}
                <Route path="/recover-password" component={RecoverPassword} />
                <Route path="/reset-password" component={ResetPassword} />
                <Route path="/verified" component={ProfileVerified} />
                <Route component={NotFound} />
              </Switch>
            )}
            {!isAppPage && (
              <AccountGate>
                <Switch>
                  <Redirect exact from="/" to="/projects" />
                  <Authenticated path="/dashboard" component={Dashboard} />
                  <Authenticated exact path="/projects" component={Projects} />
                  <Authenticated
                    exact
                    path="/projects/:projectId"
                    component={Project}
                  />
                  <Authenticated
                    path="/entities/:entityId"
                    component={Entity}
                  />
                  <Authenticated path="/flows/:flowId" component={Flow} />
                  <Authenticated path="/reports" component={Reports} />
                  <Authenticated path="/account" component={Account} />
                  <Route component={NotFound} />
                </Switch>
              </AccountGate>
            )}
            <Helmet title={String(title)} />
            <Notifications />
          </React.Fragment>
        </Router>
      )}
    </Observer>
  );
};

App.propTypes = {
  loggingIn: PropTypes.bool,
  loggedIn: PropTypes.bool,
  loadingProfile: PropTypes.bool,
  getProfile: PropTypes.func
};

const mapStateToProps = stores => ({
  loggingIn: stores.authStore.loggingIn,
  loggedIn: stores.authStore.loggedIn,
  loadingProfile: stores.userStore.loading,
  getProfile: stores.userStore.getProfile
});

export default compose(inject(mapStateToProps))(App);

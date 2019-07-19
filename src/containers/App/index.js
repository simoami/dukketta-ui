import React from 'react';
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

const Signup = Loadable({
  loader: () => import(/* webpackChunkName: "signup" */ 'containers/Signup'),
  loading: ComponentLoader
});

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

const App = () => {
  const subdomain = getSubdomain();
  const isAppPage = subdomain === 'app';

  const title = 'Dukketta'; //this.props.routing.title
  // ? `${this.props.routing.title} | Dukketta`
  // : 'App name';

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
                <Unauthenticated path="/signup" component={Signup} />
                <Route path="/recover-password" component={RecoverPassword} />
                <Route path="/reset-password" component={ResetPassword} />
                <Route path="/verified" component={ProfileVerified} />
                <Route component={NotFound} />
              </Switch>
            )}
            {!isAppPage && (
              <Switch>
                <Redirect exact from="/" to="/projects" />
                <Authenticated path="/dashboard" component={Dashboard} />
                <Authenticated exact path="/projects" component={Projects} />
                <Authenticated
                  exact
                  path="/projects/:projectId"
                  component={Project}
                />
                <Authenticated path="/entities/:entityId" component={Entity} />
                <Authenticated path="/flows/:flowId" component={Flow} />
                <Authenticated path="/reports" component={Reports} />
                <Authenticated path="/account" component={Account} />
                <Route component={NotFound} />
              </Switch>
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
  getProfile: PropTypes.func
};

const mapStateToProps = stores => ({
  userAccounts: stores.accountStore.accounts,
  getProfile: stores.userStore.getProfile
});

export default compose(inject(mapStateToProps))(App);

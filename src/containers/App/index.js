import React                  from 'react'
import PropTypes              from 'prop-types';
import { BrowserRouter as Router, Switch, Route, Redirect } from 'react-router-dom'
import Helmet                 from 'react-helmet';
import Loadable               from 'react-loadable';
import { inject, observer }   from 'mobx-react';
import ComponentLoader        from 'components/ComponentLoader';

// global styles for entire app
import './styles/app.scss';

// Application containers
import Authenticated          from 'containers/Authenticated';
import Unauthenticated        from 'containers/Unauthenticated';
import Notifications          from 'components/Notifications';

const Dashboards = Loadable({
  loader: () => import(/* webpackChunkName: "dashboards" */ 'containers/Dashboards'),
  loading: ComponentLoader
});

const Projects = Loadable({
  loader: () => import(/* webpackChunkName: "projects" */ 'containers/Projects'),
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
  loader: () => import(/* webpackChunkName: "recover-password" */ 'containers/RecoverPassword'),
  loading: ComponentLoader
});

const ResetPassword = Loadable({
  loader: () => import(/* webpackChunkName: "reset-password" */ 'containers/ResetPassword'),
  loading: ComponentLoader
});

const NotFound = Loadable({
  loader: () => import(/* webpackChunkName: "not-found" */ 'containers/NotFound'),
  loading: ComponentLoader
});

const Account = Loadable({
  loader: () => import(/* webpackChunkName: "account" */ 'containers/Account'),
  loading: ComponentLoader
});

const ProfileVerified = Loadable({
  loader: () => import(/* webpackChunkName: "profile-verified" */ 'containers/ProfileVerified'),
  loading: ComponentLoader
});

const mapStateToProps = stores => ({
  getProfile: stores.userStore.getProfile,
  loggedIn: stores.authStore.loggedIn
});

@inject(mapStateToProps) @observer
class App extends React.Component {

  static propTypes = {
    loggingIn: PropTypes.bool,
    loggedIn: PropTypes.bool
  };

  componentDidMount() {

    const { getProfile, loggedIn } = this.props;
    if (loggedIn) {
      getProfile();
    }
  }

  render() {

    const title = 'Dukketta'; //this.props.routing.title
    // ? `${this.props.routing.title} | Dukketta`
    // : 'App name';

    return (
      <Router>
        <React.Fragment>
          <Switch>
            <Redirect exact from="/" to="/dashboards" />
            <Authenticated path="/dashboards" component={Dashboards} />
            <Authenticated exact path="/projects" component={Projects} />
            <Authenticated exact path="/projects/:projectId" component={Project} />
            <Authenticated path="/entities/:entityId" component={Entity} />
            <Authenticated path="/flows/:flowId" component={Flow} />
            <Authenticated path="/reports" component={Reports} />
            <Authenticated path="/account" component={Account} />
            <Unauthenticated path="/login" component={Login} />
            <Unauthenticated path="/signup" component={Signup} />
            <Route path="/recover-password" component={RecoverPassword}/>
            <Route path="/reset-password" component={ResetPassword}/>
            <Route path="/verified" component={ProfileVerified}/>
            <Route component={NotFound}/>
          </Switch>
          <Helmet title={String(title)} />
          <Notifications />
        </React.Fragment>
      </Router>
    )
  }
}

export default App;

import React, { Component }                   from 'react'
import PropTypes                              from 'prop-types';
import { inject } from 'mobx-react';
import injectTapEventPlugin                   from 'react-tap-event-plugin'
import { Switch, Route, Redirect }            from 'react-router-dom'
import history                                from 'core/helpers/history';
import Helmet                                 from 'react-helmet';
import common                                 from 'core/helpers/common';
import { configureBackendMock }               from 'core/helpers/backend-mock';

// global styles for entire app
import './styles/app.scss';

// Application containers
import Authenticated          from 'containers/Authenticated';
import Unauthenticated        from 'containers/Unauthenticated';
import Projects               from 'containers/Projects';
import Reports                from 'containers/Reports';
import Entity                 from 'containers/Entity';
import NotFound               from 'containers/NotFound';
import Login                  from 'containers/Login';
import Signup                 from 'containers/Signup';
import RecoverPassword        from 'containers/RecoverPassword';
import ResetPassword          from 'containers/ResetPassword';
import Notifications          from 'components/Notifications';


// setup fake backend
if (common.isLocal() && __CONFIG__.mockServer !== false) {
  configureBackendMock();
}

try { injectTapEventPlugin(); } catch (e) {
  // Do nothing, just preventing error
}

@inject('notificationStore')
class App extends Component {

  constructor(props) {
    super(props);
    // clear alert on location change
    history.listen( () => props.notificationStore.clear() );
  }

  render() {

    const title = 'Dukketta'; //this.props.routing.title
      // ? `${this.props.routing.title} | Dukketta`
      // : 'App name';

    return (
      <section className="app-container">
        <Switch>
          <Route exact path="/" render={() => (
            <Redirect to="/projects" />
          )}/>
          <Authenticated exact path="/projects" component={Projects} />
          <Authenticated path="/projects/:projectId/entity/:entityId" component={Entity} />
          <Authenticated path="/reports" component={Reports} />
          <Unauthenticated path="/login" component={Login} />
          <Unauthenticated path="/signup" component={Signup} />
          <Route path="/recover-password" component={RecoverPassword}/>
          <Route path="/reset-password" component={ResetPassword}/>
          <Route component={NotFound}/>
        </Switch>
        <Helmet title={String(title)} />
        {/*<Loader />*/}
        <Notifications />
      </section>
    )
  }
}

App.propTypes = {
  loggingIn: PropTypes.bool,
  loggedIn: PropTypes.bool
};

export default App;

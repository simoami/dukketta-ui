import React, { Component }                   from 'react'
import PropTypes                              from 'prop-types';
import { connect }                            from 'react-redux'
import injectTapEventPlugin                   from 'react-tap-event-plugin'
import { withStyles }                         from 'material-ui/styles'
import {
  HashRouter as Router,
  Switch,
  Route,
  Redirect
}                                             from 'react-router-dom'
import history                                from 'core/helpers/history';
import common                                 from 'core/helpers/common';
import { alertActions }                       from 'core/actions';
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

// setup fake backend
if (common.isLocal() && __CONFIG__.mockServer !== false) {
  configureBackendMock();
}

try { injectTapEventPlugin(); } catch (e) {
  // Do nothing, just preventing error
}

class App extends Component {
  constructor(props) {
    super(props);
    const { dispatch } = this.props;
    // clear alert on location change
    history.listen( () => dispatch(alertActions.clear()) );
  }

  render() {
    const appProps = this.props;
    return (
      <Router>
        <Switch>
          <Route exact path="/" render={() => (
            <Redirect to="/projects" />
          )}/>
          <Authenticated exact path="/projects" component={Projects} {...appProps} />
          <Authenticated path="/projects/:projectId/entity/:entityId" component={Entity} {...appProps} />
          <Authenticated path="/reports" component={Reports} {...appProps} />
          <Unauthenticated path="/login" component={Login} {...appProps}/>
          <Unauthenticated path="/signup" component={Signup} {...appProps}/>
          <Route path="/recover-password" component={RecoverPassword}/>
          <Route path="/reset-password" component={ResetPassword}/>
          <Route component={NotFound}/>
        </Switch>
      </Router>
    )
  }
}

App.propTypes = {
  loggingIn: PropTypes.bool,
  loggedIn: PropTypes.bool
};

function mapStateToProps(state) {
  const { loggingIn, loggedIn } = state.authentication;
  const { alert } = state;

  return {
    loggingIn,
    loggedIn,
    alert
  };
}

export default connect(mapStateToProps)(
  withStyles(null)(App)
);
// const connectedApp = connect(mapStateToProps)(
//   withStyles(null)(App)
// );
// export { connectedApp as App };

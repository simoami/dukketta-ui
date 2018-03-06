import React                from 'react';
import PropTypes            from 'prop-types';
import { Route, Redirect }  from 'react-router-dom';
import { inject }             from 'mobx-react';

@inject('authStore')
class Authenticated extends React.Component {

  render() {
    const { authStore, component, ...rest } = this.props;
    return (
      <Route {...rest} render={(props) => {
        if (authStore.loggingIn) return <div></div>;
        return authStore.loggedIn ?
          React.createElement(component, { ...props, ...authStore }):
          (<Redirect to="/login" />);
      }} />
    );
  }
}

Authenticated.propTypes = {
  authStore: PropTypes.object,
  component: PropTypes.func
};

export default Authenticated;

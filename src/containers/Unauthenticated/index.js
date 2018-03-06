import React                from 'react';
import PropTypes            from 'prop-types';
import { Route, Redirect }  from 'react-router-dom';
import { inject }             from 'mobx-react';

@inject('authStore')
class Unauthenticated extends React.Component {

  render() {
    const {authStore, component, ...rest} = this.props;
    return (
      <Route {...rest} render={(props) => {
        return !authStore.loggedIn ?
          (React.createElement(component, {...props, loggedIn: false})) :
          (<Redirect to="/"/>);
      }}/>
    );
  }
}

Unauthenticated.propTypes = {
  authStore: PropTypes.object,
  component: PropTypes.func
};

export default Unauthenticated;

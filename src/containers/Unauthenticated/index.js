import React from 'react';
import PropTypes from 'prop-types';
import { Route } from 'react-router-dom';
import { inject, observer } from 'mobx-react';

@inject('authStore')
@observer
class Unauthenticated extends React.Component {
  render() {
    const { authStore, component, ...rest } = this.props;
    const { loggedIn } = authStore;
    return (
      <Route
        {...rest}
        render={props => {
          return !loggedIn
            ? React.createElement(component, { ...props, loggedIn: false })
            : React.createElement(component, { ...props, loggedIn: false });

          // <Redirect to={targetUrl || '/'} />
        }}
      />
    );
  }
}

Unauthenticated.propTypes = {
  authStore: PropTypes.object,
  component: PropTypes.func
};

export default Unauthenticated;

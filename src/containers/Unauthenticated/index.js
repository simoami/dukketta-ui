import React                from 'react';
import PropTypes            from 'prop-types';
import { Route, Redirect }  from 'react-router-dom';

const Unauthenticated = ({ loggedIn, component, ...rest }) => (
  <Route {...rest} render={(props) => {
    return !loggedIn ?
    (React.createElement(component, { ...props, loggedIn })) :
    (<Redirect to="/" />);
  }} />
);

Unauthenticated.propTypes = {
  loggedIn: PropTypes.bool,
  component: PropTypes.func
};

export default Unauthenticated;

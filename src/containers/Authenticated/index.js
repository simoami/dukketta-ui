import React                from 'react';
import PropTypes            from 'prop-types';
import { Route, Redirect }  from 'react-router-dom';

const Authenticated = ({ loggingIn, loggedIn, component, ...rest }) => (
  <Route {...rest} render={(props) => {
    if (loggingIn) return <div></div>;
    return loggedIn ?
    (React.createElement(component, { ...props, loggingIn, loggedIn })) :
    (<Redirect to="/login" />);
  }} />
);

Authenticated.propTypes = {
  loggingIn: PropTypes.bool,
  loggedIn: PropTypes.bool,
  component: PropTypes.func
};

export default Authenticated;

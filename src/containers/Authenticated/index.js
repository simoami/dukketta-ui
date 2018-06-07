import React                from 'react';
import PropTypes            from 'prop-types';
import { Route, Redirect }  from 'react-router-dom';
import { inject, observer } from 'mobx-react';

@inject('authStore')
@observer
class Authenticated extends React.Component {

  render() {
    const { authStore, component, ...rest } = this.props;
    const { loggedIn, loggingIn } = authStore;
    return (
      <Route {...rest} render={(props) => {
        const targetUrl = props.match.url || '/';
        if (loggingIn) return <div></div>;
        if (!loggedIn) {
          localStorage.setItem('targetUrl', targetUrl);
        }
        return loggedIn ?
          React.createElement(component, { ...props, ...authStore, ...props.match.params }):
          (<Redirect to={`/login?targetUrl=${targetUrl}`}/>);
      }} />
    );
  }
}

Authenticated.propTypes = {
  authStore: PropTypes.object,
  component: PropTypes.func
};

export default Authenticated;

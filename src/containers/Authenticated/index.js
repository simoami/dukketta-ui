import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { Route } from 'react-router-dom';
import { inject, Observer } from 'mobx-react';
import { getSubdomain } from 'core/helpers/common';

const Authenticated = ({
  loggedIn,
  loggingIn,
  loadingAccounts,
  setTargetUrl,
  component,
  ...rest
}) => {
  useEffect(() => {
    const subdomain = getSubdomain();

    if (!loggedIn) {
      let redirectUrl = `${__CONFIG__.publicUrl.replace(
        '{subdomain}',
        'app'
      )}/login`;
      if (subdomain !== 'app') {
        const targetUrl = window.location.href;
        setTargetUrl(targetUrl);
        redirectUrl = redirectUrl + `?targetUrl=${targetUrl}`;
      }
      window.location.replace(redirectUrl);
    }
  }, []);

  // TODO return loading mask
  if (loggingIn || loadingAccounts) return null;

  return (
    <Observer>
      {() => (
        <Route
          {...rest}
          render={props => {
            return React.createElement(component, {
              ...props,
              ...props.match.params
            });
          }}
        />
      )}
    </Observer>
  );
};

Authenticated.propTypes = {
  component: PropTypes.func,
  loggedIn: PropTypes.bool,
  loggingIn: PropTypes.bool,
  targetUrl: PropTypes.string,
  setTargetUrl: PropTypes.func,
  loadingAccounts: PropTypes.bool,
  getAccounts: PropTypes.func,
  profile: PropTypes.object
};

const mapStateToProps = stores => ({
  loggingIn: stores.authStore.loggingIn,
  loggedIn: stores.authStore.loggedIn,
  targetUrl: stores.authStore.targetUrl,
  setTargetUrl: stores.authStore.setTargetUrl,
  loadingAccounts: stores.accountStore.busy,
  getAccounts: stores.accountStore.getUserAccounts,
  profile: stores.userStore.profile
});

export default inject(mapStateToProps)(Authenticated);

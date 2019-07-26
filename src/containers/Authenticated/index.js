import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Route, Redirect } from 'react-router-dom';
import { inject, Observer } from 'mobx-react';
import { getSubdomain, isSubdomainValid } from 'core/helpers/common';

const Authenticated = ({
  loggedIn,
  loggingIn,
  loadingAccounts,
  setTargetUrl,
  getAccounts,
  getProfile,
  component,
  path,
  ...rest
}) => {
  const [noAccounts, setNoAccounts] = useState(false);
  const [selectAccount, setSelectAccount] = useState(false);
  const [defaultAccount, setDefaultAccount] = useState(null);
  const [invalidAccount, setInvalidAccount] = useState(false);
  useEffect(() => {
    async function loadAccounts() {
      const subdomain = getSubdomain();
      if (loggedIn) {
        const accounts = await getAccounts();
        if (accounts.length === 0) {
          setNoAccounts(true);
        }
        if (subdomain === 'app') {
          accounts.length > 1
            ? setSelectAccount(true)
            : setDefaultAccount(accounts[0]);
        } else {
          if (!isSubdomainValid(accounts, subdomain)) {
            setInvalidAccount(true);
          }
        }
        // getProfile().then(getAccounts);
      } else {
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
    }
    loadAccounts().then(getProfile);
  }, []);

  // TODO return loading mask
  if (loggingIn || loadingAccounts) return null;
  else if (noAccounts && path !== '/no-active-account')
    return <Redirect to="/no-active-account" />;
  else if (defaultAccount) {
    window.location.href = defaultAccount.baseUrl;
    return null;
  } else if (selectAccount && path !== '/select-account')
    return <Redirect to={'/select-account'} />;
  else if (invalidAccount && path !== '/invalid-account')
    return <Redirect to={'/invalid-account'} />;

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
  getProfile: PropTypes.func
};

const mapStateToProps = stores => ({
  loggingIn: stores.authStore.loggingIn,
  loggedIn: stores.authStore.loggedIn,
  targetUrl: stores.authStore.targetUrl,
  setTargetUrl: stores.authStore.setTargetUrl,
  loadingAccounts: stores.accountStore.busy,
  getAccounts: stores.accountStore.getUserAccounts,
  getProfile: stores.userStore.getProfile
});

export default inject(mapStateToProps)(Authenticated);

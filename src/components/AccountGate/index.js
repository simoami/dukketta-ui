import React, { useState, useEffect } from 'react';
import { compose } from 'recompose';
import PropTypes from 'prop-types';
import { Redirect } from 'react-router-dom';
import { getSubdomain, isSubdomainValid } from 'core/helpers/common';
import { inject, Observer } from 'mobx-react';

const AccountGate = ({
  loggedIn,
  loggingIn,
  loadingProfile,
  path,
  profile,
  children
}) => {
  const subdomain = getSubdomain();
  const [noAccounts, setNoAccounts] = useState(false);
  const [selectAccount, setSelectAccount] = useState(false);
  const [defaultAccount, setDefaultAccount] = useState(null);
  const [invalidAccount, setInvalidAccount] = useState(false);

  useEffect(() => {
    if (loggedIn && !loadingProfile) {
      const accounts = profile ? profile.memberships.map(m => m.account) : [];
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
    }
  }, []);

  if (loggingIn || loadingProfile) return null;
  else if (noAccounts && path !== '/no-active-account')
    return <Redirect to="/no-active-account" />;
  else if (defaultAccount) {
    window.location.href = defaultAccount.baseUrl;
    return null;
  } else if (selectAccount && path !== '/select-account')
    return <Redirect to={'/select-account'} />;
  else if (invalidAccount && path !== '/invalid-account')
    return <Redirect to={'/invalid-account'} />;
  return <Observer>{() => children}</Observer>;
};

AccountGate.propTypes = {
  loggingIn: PropTypes.bool,
  loggedIn: PropTypes.bool,
  loadingProfile: PropTypes.bool
};

const mapStateToProps = stores => ({
  loggingIn: stores.authStore.loggingIn,
  loggedIn: stores.authStore.loggedIn,
  loadingProfile: stores.userStore.loading,
  profile: stores.userStore.profile
});
export default compose(inject(mapStateToProps))(AccountGate);

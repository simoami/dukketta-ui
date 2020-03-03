import React from 'react'
import PropTypes from 'prop-types'
import { Route, Redirect, Switch } from 'react-router-dom'
import Welcome from './Welcome'
import Profile from './Profile'
import Team from './Team'

function AccountSetup({ match }) {
  return (
    <Switch>
      <Redirect exact from={match.path} to={`${match.path}/step/1`} />
      <Route path={`${match.path}/step/1`} component={Welcome} basePath={match.path} />
      <Route path={`${match.path}/step/2`} component={Profile} basePath={match.path} />
      <Route path={`${match.path}/step/3`} component={Team} basePath={match.path} />
    </Switch>
  )
}

AccountSetup.propTypes = {
  match: PropTypes.object.isRequired,
}

export default AccountSetup

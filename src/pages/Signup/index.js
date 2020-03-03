import React from 'react'
import PropTypes from 'prop-types'
import { Route, Redirect, Switch } from 'react-router-dom'
import Profile from './Profile'

function Signup({ match }) {
  return (
    <Switch>
      <Redirect exact from={match.path} to={`${match.path}/1`} />
      <Route path={`${match.path}/1`} component={Profile} basePath={match.path} />
    </Switch>
  )
}

Signup.propTypes = {
  match: PropTypes.object.isRequired,
}

export default Signup

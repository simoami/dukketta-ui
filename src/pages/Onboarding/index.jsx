import React from 'react'
import PropTypes from 'prop-types'
import { Route, Redirect, Switch } from 'react-router-dom'
import { inject } from 'mobx-react'
import compose from '@shopify/react-compose'
import Organization from './Organization'
import Team from './Team'

function Onboarding({ match, viewStore }) {
  return (
    <Switch>
      <Redirect exact from={match.url} to={`${match.url}/organization`} />
      <Route path={`${match.path}/organization`} component={Organization} basePath={match.path} />
      <Route path={`${match.path}/team`} component={Team} basePath={match.path} />
    </Switch>
  )
}

Onboarding.propTypes = {
  match: PropTypes.object.isRequired,
  viewStore: PropTypes.object.isRequired,
}

const mapStateToProps = (stores) => ({
  viewStore: stores.viewStore,
})

export default compose(inject(mapStateToProps))(Onboarding)

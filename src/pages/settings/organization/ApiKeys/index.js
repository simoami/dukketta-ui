import React from 'react'
import { Route, Switch } from 'react-router-dom'
import PropTypes from 'prop-types'
import ApiKeys from './ApiKeys'
import ApiKey from './ApiKey'

const ApiKeysIndex = ({ match }) => {
  return (
    <Switch>
      <Route exact path="/organization/api-keys" component={ApiKeys} />
      <Route path="/organization/api-keys/:apiKey" component={ApiKey} />
    </Switch>
  )
}

ApiKeysIndex.propTypes = {
  match: PropTypes.object.isRequired,
}

export default ApiKeysIndex

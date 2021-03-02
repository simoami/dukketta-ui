import React from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject } from 'mobx-react'
import Crumb from './crumb'

const ApiKeyCrumb = ({ apiKey, params }) => {
  return (
    <Crumb>
      {apiKey ? apiKey.name : (params.apiKey || 'Api Key')}
    </Crumb>
  )
}

ApiKeyCrumb.propTypes = {
  apiKey: PropTypes.object,
}

const mapStateToProps = stores => ({
  apiKey: stores.apiKeyStore.item,
})
export default compose(inject(mapStateToProps))(ApiKeyCrumb)

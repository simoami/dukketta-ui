import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import {
  BrowserRouter as Router,
} from 'react-router-dom'
import { compose } from 'recompose'
import Helmet from 'react-helmet'
import { inject, Observer } from 'mobx-react'
import { getSubdomain } from 'core/helpers/common'
// Application containers
import Notifications from 'components/Notifications'
import ConfirmationDialog from 'components/ConfirmationDialog'
import RenameDialog from 'components/Dialogs/RenameDialog'
import AccountGate from '../../components/AccountGate'
import CommonRoutes from './components/CommonRoutes'
import ClientRoutes from './components/ClientRoutes'

// global styles for entire app
import './styles/app.scss'

const App = ({ loggedIn, getProfile }) => {
  const subdomain = getSubdomain()
  const isClientPage = subdomain !== 'app'
  const title = 'Dukketta' // this.props.routing.title
  // ? `${this.props.routing.title} | Dukketta`
  // : 'App name';

  useEffect(() => {
    loggedIn && getProfile()
  }, [getProfile, loggedIn])

  return (
    <Observer>
      {() => (
        <Router>
          <>
            {!isClientPage && <CommonRoutes />}
            {isClientPage &&
              (
                <AccountGate>
                  <ClientRoutes />
                </AccountGate>
              )}
            <Helmet title={String(title)} />
            <ConfirmationDialog />
            <RenameDialog />
            <Notifications />
          </>
        </Router>
      )}
    </Observer>
  )
}

App.propTypes = {
  loggedIn: PropTypes.bool,
  getProfile: PropTypes.func,
}

const mapStateToProps = stores => ({
  loggedIn: stores.authStore.loggedIn,
  getProfile: stores.userStore.getProfile,
})

export default compose(inject(mapStateToProps))(App)

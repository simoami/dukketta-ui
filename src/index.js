import React, { Suspense } from 'react'
import ReactDOM from 'react-dom'
import * as Sentry from '@sentry/browser'
import { Provider as MobxProvider } from 'mobx-react'
import { MuiThemeProvider, ThemeProvider } from '@material-ui/core/styles'
import App from 'pages/App'
import * as stores from 'core/stores'
import { isLocal } from 'core/helpers/common'
import { configureBackendMock } from 'core/helpers/backend-mock'
import ConnectedIntlProvider from 'components/ConnectedIntlProvider'
import * as serviceWorker from './serviceWorker'
import theme from './theme'
import './i18n'

// if (process.env.NODE_ENV !== 'production') {
//   const { whyDidYouUpdate } = require('why-did-you-update');
//   whyDidYouUpdate(React, { groupByComponent: true, collapseComponentGroups: true, exclude: /^Connect/ });
// }

// setup fake backend
if (isLocal() && __CONFIG__.mockServer !== false) {
  configureBackendMock()
}

if (process.env.NODE_ENV === 'production') {
  Sentry.init({ dsn: '' })
} else {
  // const axe = require('react-axe')
  // axe(React, ReactDOM, 3000)
}

function renderApp(app) {
  ReactDOM.render(
    <MobxProvider {...stores}>
      <ConnectedIntlProvider>
        <MuiThemeProvider theme={theme}>
          <ThemeProvider theme={theme}>
            <Suspense fallback={<div>Loading Application...</div>}>
              {app}
            </Suspense>
          </ThemeProvider>
        </MuiThemeProvider>
      </ConnectedIntlProvider>
    </MobxProvider>,
    document.getElementById('app'),
  )
}

ensureFetch()
  .then(ensureIntl)
  .then(() => renderApp(<App />))

function ensureFetch() {
  if ('fetch' in window) {
    return Promise.resolve()
  }
  return new Promise((resolve) => {
    require.ensure([
      'whatwg-fetch',
    ], (require) => {
      require('whatwg-fetch')
      resolve()
    }, 'fetch')
  })
}
function ensureIntl() {
  if ('Intl' in window) {
    return Promise.resolve()
  }
  return new Promise((resolve) => {
    require.ensure([
      'intl',
      'intl/locale-data/jsonp/en.js',
    ], (require) => {
      require('intl')
      require('intl/locale-data/jsonp/en.js')
      resolve()
    }, 'intl')
  })
}

// if (module.hot) {
//   module.hot.accept('pages/App', () => {
//     const NextApp = require('pages/App').default;
//
//     renderApp(<NextApp />);
//   });
// }

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: http://bit.ly/CRA-PWA
serviceWorker.register()

import React, { ReactNode, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import * as Sentry from '@sentry/browser'
import { Provider as MobxProvider } from 'mobx-react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { MuiThemeProvider, ThemeProvider } from '@material-ui/core/styles'
import * as stores from '@/core/stores'
import { queryClient } from '@/core/api/query-client'
import { AuthProvider } from '@/core/contexts'
import App from '@/pages/App'
import ConnectedIntlProvider from '@/components/ConnectedIntlProvider'
import * as serviceWorker from './serviceWorker'
import theme from './theme'
import './i18n'

if (import.meta.env.PROD) {
  Sentry.init({ dsn: '' })
} else {
  // const axe = require('react-axe')
  // axe(React, ReactDOM, 3000)
}

function renderApp(app: ReactNode) {
  const rootElement = document.querySelector('[data-js="root"]')
  if (!rootElement) throw new Error('Cannot render app. target element doesnʼt exist')
  const root = createRoot(rootElement)
  root.render(
    <StrictMode>
      <MobxProvider {...stores}>
        <QueryClientProvider client={queryClient}>
          <ConnectedIntlProvider>
            <MuiThemeProvider theme={theme}>
              <ThemeProvider theme={theme}>
                <AuthProvider>{app}</AuthProvider>
              </ThemeProvider>
            </MuiThemeProvider>
          </ConnectedIntlProvider>
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </MobxProvider>
    </StrictMode>,
  )
}

renderApp(<App />)

// ensureIntl().then(() => renderApp(<App />))

// function ensureIntl() {
//   if ('Intl' in window) {
//     return Promise.resolve()
//   }
//   return new Promise((resolve) => {
//     require.ensure(
//       ['intl', 'intl/locale-data/jsonp/en.js'],
//       (require) => {
//         require('intl')
//         require('intl/locale-data/jsonp/en.js')
//         resolve()
//       },
//       'intl',
//     )
//   })
// }

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: http://bit.ly/CRA-PWA
serviceWorker.register()

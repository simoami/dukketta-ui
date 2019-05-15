import React                            from 'react';
import ReactDOM                         from 'react-dom';
import { Provider as MobxProvider }     from 'mobx-react';
import { MuiThemeProvider }             from '@material-ui/core/styles';
import { ThemeProvider }             from '@material-ui/styles';
import App                              from 'containers/App';
import theme                            from './theme'
import * as stores                      from 'core/stores';
import { isLocal }                      from 'core/helpers/common';
import { configureBackendMock }         from 'core/helpers/backend-mock';
import * as serviceWorker               from './serviceWorker';
import ConnectedIntlProvider            from 'components/ConnectedIntlProvider';

// if (process.env.NODE_ENV !== 'production') {
//   const { whyDidYouUpdate } = require('why-did-you-update');
//   whyDidYouUpdate(React, { groupByComponent: true, collapseComponentGroups: true, exclude: /^Connect/ });
// }

// setup fake backend
if (isLocal() && __CONFIG__.mockServer !== false) {
  configureBackendMock();
}

function renderApp(app) {
  return ReactDOM.render(
    <MobxProvider {...stores}>
      <ConnectedIntlProvider>
        <MuiThemeProvider theme={theme}>
          <ThemeProvider theme={theme}>
            {app}
          </ThemeProvider>
        </MuiThemeProvider>
      </ConnectedIntlProvider>
    </MobxProvider>,
    document.getElementById('app')
  );
}

ensureFetch()
  .then(ensureIntl)
  .then(() => renderApp(<App />));

function ensureFetch() {
  if ('fetch' in window) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    require.ensure([
      'whatwg-fetch'
    ], (require) => {
      require('whatwg-fetch');
      resolve();
    }, 'fetch');
  });
}
function ensureIntl() {
  if ('Intl' in window) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    require.ensure([
      'intl',
      'intl/locale-data/jsonp/en.js'
    ], (require) => {
      require('intl');
      require('intl/locale-data/jsonp/en.js');
      resolve();
    }, 'intl');
  });
}

// if (module.hot) {
//   module.hot.accept('containers/App', () => {
//     const NextApp = require('containers/App').default;
//
//     renderApp(<NextApp />);
//   });
// }

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: http://bit.ly/CRA-PWA
serviceWorker.register();

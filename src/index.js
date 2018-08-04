import React                            from 'react';
import ReactDOM                         from 'react-dom';
import { Provider }                     from 'mobx-react';
import { IntlProvider, addLocaleData }  from 'react-intl';
import { MuiThemeProvider }             from '@material-ui/core/styles';
import App                              from 'containers/App';
import theme                            from './theme'
import * as stores                      from 'core/stores';
import * as common                      from 'core/helpers/common';
import { configureBackendMock }         from 'core/helpers/backend-mock';
import * as serviceWorker               from './serviceWorker';

// if (process.env.NODE_ENV !== 'production') {
//   const { whyDidYouUpdate } = require('why-did-you-update');
//   whyDidYouUpdate(React, { groupByComponent: true, collapseComponentGroups: true, exclude: /^Connect/ });
// }

// Translation
import en from 'react-intl/locale-data/en';
import fr from 'react-intl/locale-data/fr';
import enTranslations from 'translations/en.json';
import frTranslations from 'translations/fr.json';

addLocaleData([...en, ...fr]);

// setup fake backend
if (common.isLocal() && __CONFIG__.mockServer !== false) {
  configureBackendMock();
}

const messages = {
  'en-US': enTranslations,
  en: enTranslations,
  fr: frTranslations
};

const formats = {
  number: {
    percent: {
      style: 'percent',
      maximumFractionDigits: 2
    },
    decimal: {
      style: 'decimal',
      minimumFractionDigits: 2
    },
    currency: {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'symbol',
      maximumFractionDigits: 2
    },
    'currency-report': {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'symbol',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    },
    'currency-report-no-symbol': {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }
  }
};

function renderApp(app) {
  return ReactDOM.render(
    <Provider {...stores}>
      <IntlProvider locale={common.resolveBrowserLocale()} formats={formats} messages={messages[navigator.language]}>
        <MuiThemeProvider theme={theme}>
          {app}
        </MuiThemeProvider>
      </IntlProvider>
    </Provider>,
    document.getElementById('app')
  );
}

renderApp(<App />);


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

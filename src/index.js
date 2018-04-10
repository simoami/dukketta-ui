import React                            from 'react';
import ReactDOM                         from 'react-dom';
import { Provider }                     from 'mobx-react';
import { IntlProvider, addLocaleData }  from 'react-intl';
import { HashRouter as Router }         from 'react-router-dom'
import { MuiThemeProvider }             from 'material-ui/styles';
import App                              from 'containers/App';
import theme                            from './theme'
import * as stores                      from 'core/stores';
import * as common                      from 'core/helpers/common';
import { configureBackendMock }         from 'core/helpers/backend-mock';
import injectTapEventPlugin             from 'react-tap-event-plugin'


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

try { injectTapEventPlugin(); } catch (e) {
  // Do nothing, just preventing error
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
      minimumFractionDigits: 2
    },
    currency: {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'symbol',
      maximumFractionDigits: 2
    }
  }
};

function renderApp(app) {
  return ReactDOM.render(
    <Provider {...stores}>
      <IntlProvider locale={navigator.language} formats={formats} messages={messages[navigator.language]}>
        <Router>
          <MuiThemeProvider theme={theme}>
            {app}
          </MuiThemeProvider>
        </Router>
      </IntlProvider>
    </Provider>,
    document.getElementById('root')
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

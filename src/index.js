import React                            from 'react';
import ReactDOM                         from 'react-dom';
import { Provider }                     from 'mobx-react';
import { MuiThemeProvider }             from '@material-ui/core/styles';
import App                              from 'containers/App';
import theme                            from './theme'
import * as stores                      from 'core/stores';
import * as common                      from 'core/helpers/common';
import { configureBackendMock }         from 'core/helpers/backend-mock';
import * as serviceWorker               from './serviceWorker';
import ConnectedIntlProvider            from 'components/ConnectedIntlProvider';

// if (process.env.NODE_ENV !== 'production') {
//   const { whyDidYouUpdate } = require('why-did-you-update');
//   whyDidYouUpdate(React, { groupByComponent: true, collapseComponentGroups: true, exclude: /^Connect/ });
// }

// setup fake backend
if (common.isLocal() && __CONFIG__.mockServer !== false) {
  configureBackendMock();
}

function renderApp(app) {
  return ReactDOM.render(
    <Provider {...stores}>
      <ConnectedIntlProvider>
        <MuiThemeProvider theme={theme}>
          {app}
        </MuiThemeProvider>
      </ConnectedIntlProvider>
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

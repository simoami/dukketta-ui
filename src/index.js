import React          from 'react';
import ReactDOM       from 'react-dom';
import { Provider }   from 'mobx-react';
import { useStrict }  from 'mobx';
import { HashRouter as Router } from 'react-router-dom'
import { MuiThemeProvider } from 'material-ui/styles';
import App            from 'containers/App';
import theme          from './theme'
import * as stores         from 'core/stores';

useStrict(true);

ReactDOM.render(
  <Provider {...stores}>
    <Router>
      <MuiThemeProvider theme={theme}>
        <App/>
      </MuiThemeProvider>
    </Router>
  </Provider>,
  document.getElementById('root')
);

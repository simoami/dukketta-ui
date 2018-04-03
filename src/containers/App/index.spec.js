import React from 'react';
import ReactDOM from 'react-dom';
import { observable, useStrict } from 'mobx';
import { HashRouter as Router } from 'react-router-dom'
import App from './index';

describe('App', () => {

  let notificationStore;

  beforeEach(() => {
    //turn off strict mode when testing with mock store
    useStrict(false);

    notificationStore = observable({
      type: 'info',
      message: '',
      show: false,
      duration: 2000,
      info: () => {},
      success: () => {},
      warning: () => {},
      error: () => {}
    });
  });

  it('renders without crashing', () => {
    console.log('app teti');
    const div = document.createElement('div');
    ReactDOM.render(<Router><App notificationStore={notificationStore}/></Router>, div);
  });
});
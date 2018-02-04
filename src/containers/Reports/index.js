import React, { Component } from 'react';

/* component styles */
import { styles } from './styles.scss';

import Header     from 'containers/Header';

export default class Reports extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div className={['container', styles].join(' ')}>
        <Header />
        <h1>Reports</h1>
      </div>
    );
  }
}

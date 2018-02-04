import React, { Component } from 'react';

/* component styles */
import { styles } from './styles.scss';

import Header     from 'containers/Header';

export default class NotFound extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { location } = this.props;
    return (
      <div className={['container', styles].join(' ')}>
        <Header/>
        <h1>404 - Page Not Found</h1>
        <h3>No match for <code>{location.pathname}</code></h3>
      </div>
    );
  }
}

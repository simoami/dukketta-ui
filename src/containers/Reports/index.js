import React      from 'react';
import { inject } from 'mobx-react';

// Components
import Header     from 'containers/Header';

@inject('viewStore')
export default class Reports extends React.Component {

  componentDidMount() {

    this.props.viewStore.hideLoadingMask();
  }

  render() {
    return (
      <div className={'container'}>
        <Header />
        <h1>Reports</h1>
      </div>
    );
  }
}

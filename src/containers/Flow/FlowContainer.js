import React from 'react';
import PropTypes                  from 'prop-types';
import { inject, observer }       from 'mobx-react';
import { Redirect }               from 'react-router-dom';

const mapStateToProps = stores => ({
  deletedRecord: stores.flowStore.deletedRecord
});

@inject(mapStateToProps)
@observer
class FlowContainer extends React.Component {

  render() {

    const { flowId, deletedRecord, parentUrl, children } = this.props;

    if (deletedRecord && flowId === deletedRecord.id) {
      return <Redirect to={parentUrl} />
    }
    return children;
  }
}

FlowContainer.propTypes = {
  flowId: PropTypes.string,
  parentUrl: PropTypes.string.isRequired
};

export default FlowContainer;
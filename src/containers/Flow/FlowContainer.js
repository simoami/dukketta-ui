import React from 'react';
import PropTypes from 'prop-types';
import { inject, Observer } from 'mobx-react';
import { Redirect } from 'react-router-dom';
import { compose } from 'recompose';

const FlowContainer = ({ flowId, deletedRecord, parentUrl, children }) => {
  if (deletedRecord && flowId === deletedRecord.id) {
    return <Redirect to={parentUrl} />;
  }
  return <Observer>{() => children}</Observer>;
};

FlowContainer.propTypes = {
  flowId: PropTypes.string,
  parentUrl: PropTypes.string.isRequired
};

const mapStateToProps = stores => ({
  deletedRecord: stores.flowStore.deletedRecord
});

export default compose(inject(mapStateToProps))(FlowContainer);

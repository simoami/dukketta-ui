import React from 'react';
import PropTypes                  from 'prop-types';
import { inject, observer }       from 'mobx-react';
import { Redirect }               from 'react-router-dom';

const mapStateToProps = stores => ({
  flowStore: stores.flowStore,
  flow: stores.flowStore.item,
  deletedRecord: stores.flowStore.deletedRecord
});

@inject(mapStateToProps)
@observer
class FlowContainer extends React.Component {

  componentDidMount() {

    this.loadData(this.props.flowId);
  }

  componentDidUpdate(prevProps) {

    if (this.props.flowId !== prevProps.flowId) {
      this.loadData(this.props.flowId);
    }
  }

  loadData = (id) => {
    this.props.flowStore.getById(id);
  };

  render() {

    const { flowId, deletedRecord, parentUrl, children } = this.props;

    if (deletedRecord && flowId === deletedRecord.id) {
      return <Redirect to={parentUrl} />
    }
    return (<div>
      { children }
    </div>);
  }
}

FlowContainer.propTypes = {
  flowId: PropTypes.string,
  parentUrl: PropTypes.string.isRequired
};

export default FlowContainer;
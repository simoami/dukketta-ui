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
    const flowId = this.props.match.params.flowId;
    this.loadData(flowId);
  }

  componentWillReceiveProps(props) {

    const flowId = this.props.match.params.flowId;
    if (props.match.params.flowId !== flowId) {
      this.loadData(props.match.params.flowId);
    }
  }

  loadData = (id) => {
    this.props.flowStore.getById(id);
  };

  render() {

    const { flow, deletedRecord, parentUrl, children } = this.props;

    if (deletedRecord && flow && flow.id === deletedRecord.id) {
      return <Redirect to={parentUrl} />
    }
    return (<div>
      { children }
    </div>);
  }
}

FlowContainer.propTypes = {
  flowId: PropTypes.string,
  flow: PropTypes.object,
  parentUrl: PropTypes.string.isRequired
};

export default FlowContainer;
import React from 'react';
import PropTypes                  from 'prop-types';
import { inject, observer }       from 'mobx-react';

const mapStateToProps = stores => ({
  flowStore: stores.flowStore,
  loading: stores.flowStore.loading,
  flow: stores.flowStore.item
});

@inject(mapStateToProps)
@observer
class FlowContainer extends React.Component {

  componentDidMount() {
    this.loadData(this.props.flowId);
  }

  componentWillReceiveProps(props) {
    if (props.flowId !== this.props.flowId) {
      this.loadData(props.flowId);
    }
  }

  loadData = (id) => {
    this.props.flowStore.getById(id);
  };

  render() {
    const { children } = this.props;
    return (<div>
      { children }
    </div>);
  }
}

FlowContainer.propTypes = {
  flowId: PropTypes.string
};

export default FlowContainer;
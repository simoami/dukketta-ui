import React from 'react';
import ReactDOM from 'react-dom';
import PropTypes from 'prop-types';

class SimpleTextEditor extends React.Component {

  getValue() {

    let updated = {
      [this.props.column.key]: this.getInputNode().value
    };
    return updated;
  }

  getInputNode() {

    let domNode = ReactDOM.findDOMNode(this);
    if (domNode.tagName === 'INPUT') {
      return domNode;
    }
    return domNode.querySelector('input:not([type=hidden])');
  }

  render() {
    return (<input ref={(node) => this.input = node} type="text" onBlur={this.props.onBlur} defaultValue={this.props.value} />);
  }
}

SimpleTextEditor.propTypes = {
  onKeyDown: PropTypes.func.isRequired,
  value: PropTypes.any.isRequired,
  onBlur: PropTypes.func.isRequired,
  column: PropTypes.object.isRequired,
  commit: PropTypes.func.isRequired
};

export default SimpleTextEditor;

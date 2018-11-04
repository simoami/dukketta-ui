import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
// import ReactDOM from 'react-dom';

const styles = theme => ({
  input: {
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit
  }
});

class SimpleNumericEditor extends React.Component {

  inputRef = React.createRef();

  componentDidMount() {
    this.props.setInputNode(this.inputRef.current);
  }

  // getValue() {
  //
  //   let updated = {
  //     [this.props.column.key]: this.getInputNode().value
  //   };
  //   return updated;
  // }

  onChange = () => {
    const { value } = this.inputRef.current;
    if (value !== this.props.value) {
      this.props.setValue(value);
    }
  };

  // getInputNode() {
  //
  //   let domNode = ReactDOM.findDOMNode(this);
  //   if (domNode.tagName === 'INPUT') {
  //     return domNode;
  //   }
  //   return domNode.querySelector('input:not([type=hidden])');
  // }

  render() {
    const { classes } = this.props;
    return (<input
      ref={this.inputRef}
      type="number"
      onBlur={this.onChange}
      defaultValue={this.props.value}
      className={classes.input}
      onChange={this.onChange}
    />);
  }
}

SimpleNumericEditor.propTypes = {
  classes: PropTypes.object.isRequired,
  onKeyDown: PropTypes.func.isRequired,
  value: PropTypes.any.isRequired,
  onBlur: PropTypes.func.isRequired,
  column: PropTypes.object.isRequired,
  commit: PropTypes.func.isRequired,
  setInputNode: PropTypes.func.isRequired,
  setValue: PropTypes.func.isRequired
};

// export default GrowthEditor;
export default withStyles(styles)(SimpleNumericEditor);

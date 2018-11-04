import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import classnames from 'classnames';

const styles = theme => ({
  root: {
    position: 'relative'
  },
  controls: {
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    width: theme.spacing.unit * 3,
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0
  },
  typeButton: {
    boxSizing: 'border-box',
    border: `1px solid ${theme.standards.colors.gray[300]}`,
    borderRadius: 2,
    margin: 2,
    cursor: 'pointer',
    '&:hover': {
      borderColor: theme.standards.colors.gray[400]
    },
    '&:last-child': {
      marginTop: 0
    },
    '&.selected': {
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.common.white,
      border: 0,
      cursor: 'default'
    }
  },
  input: {
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit * 3
  }
});

class GrowthEditor extends React.Component {

  state = {
    type: null
  };

  inputRef = React.createRef();

  static getDerivedStateFromProps(nextProps, prevState) {

    if (!prevState.type) {
      const dataIndex = `data${nextProps.column.colIdx}`;
      const key = nextProps.rowData.key;
      const data = nextProps.rowData[dataIndex];
      return {
        type: data[`${key}Type`]
      };
    }
    return null;
  }

  componentDidMount() {
    this.props.setInputNode(this.inputRef.current);
  }

  componentDidUpdate() {
    this.onChange();
  }

  onSelectType = type => () => {
    this.setState({ type });
  };

  // getValue() {
  //
  //   const updated = {
  //     [this.props.column.key]: this.getInputNode().value
  //   };
  //   return updated;
  // }

  onChange = () => {
    const { value } = this.inputRef.current;
    const { type } = this.state;
    this.props.setValue({
      value,
      type
    });
  };

  // getInputNode() {
  //
  //   return this.inputRef.current;
  //
  //   // let domNode = ReactDOM.findDOMNode(this);
  //   // if (domNode.tagName === 'INPUT') {
  //   //   return domNode;
  //   // }
  //   // return domNode.querySelector('input:not([type=hidden])');
  // }

  render() {

    const { classes, column, rowData } = this.props;
    const { type } = this.state;
    const value = rowData[column.key];

    return (
      <div className={classes.root}>
        <input ref={this.inputRef} type="number"
               onBlur={this.onChange}
               defaultValue={value}
               className={classes.input}
               onChange={this.onChange}
        />
        <div className={classes.controls}>
          <div
            tabIndex="0"
            className={classnames(classes.typeButton, { selected: type === 'percent' })}
            onClick={this.onSelectType('percent')}
          >%</div>
          <div
            tabIndex="0"
            className={classnames(classes.typeButton, { selected: type === 'flat' })}
            onClick={this.onSelectType('flat')}
          >±</div>
        </div>
      </div>);
  }
}

GrowthEditor.propTypes = {
  // onKeyDown: PropTypes.func.isRequired,
  value: PropTypes.any.isRequired,
  onBlur: PropTypes.func.isRequired,
  column: PropTypes.object.isRequired,
  // commit: PropTypes.func.isRequired,
  setInputNode: PropTypes.func.isRequired,
  setValue: PropTypes.func.isRequired
};

// export default GrowthEditor;
export default withStyles(styles)(GrowthEditor);

import React from 'react';
import * as PropTypes from 'prop-types';
import CounterAnim from './CounterAnim';

class Counter extends React.Component {

  state = {
    value: 0
  };

  componentDidMount() {

    const { duration } = this.props;
    this.counter = new CounterAnim({
      start: 0,
      end: this.props.end,
      duration: duration ? duration * 1000 : 1000,
      cb: this.onAnim
    });
    this.counter.start();
  }

  onAnim = (value) => {

    if (this.state.value !== value) {
      this.setState({ value });
    }
  };

  render() {
    const { children} = this.props;
    const { value } = this.state;
    return children({ value });
  }
}

Counter.propTypes = {
  children: PropTypes.func.isRequired,
  start: PropTypes.number,
  end: PropTypes.number,
  duration: PropTypes.number
};

export default Counter;

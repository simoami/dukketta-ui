import React from 'react';
import * as PropTypes from 'prop-types';
import { easing, tween } from 'popmotion';

class Counter extends React.Component {

  state = {
    value: 0
  };

  componentDidMount() {

    const { duration, start, end } = this.props;

    this.playback = tween({
      from: start || 0,
      to: end || 0,
      duration: duration ? duration * 1000 : 1000,
      // elapsed: 500,
      ease: easing.cubicBezier(0.3, 1, 0, 1)
    }).start(this.onAnim);
  }

  componentWillUnmount() {
    if (this.playback) {
      this.playback.stop();
    }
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

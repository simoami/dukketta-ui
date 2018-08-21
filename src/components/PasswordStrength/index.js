import React, {Component} from 'react';
import PropTypes      from 'prop-types';
import zxcvbn         from 'zxcvbn';
import { withStyles } from '@material-ui/core/styles';
import { classnames } from 'core/helpers/common';
import green          from '@material-ui/core/colors/green';
import lime           from '@material-ui/core/colors/lime';
import amber          from '@material-ui/core/colors/amber';

const styles = theme => ({
  root: {
    fontSize: 11,
    display: 'inline-block',
    background: theme.palette.primary.main,
    color: theme.palette.common.white,
    padding: '2px 6px',
    textTransform: 'uppercase',
    fontWeight: theme.typography.fontWeightMedium,
    borderRadius: 2,
    transition: '0.5s background linear',
    cursor: 'default',
    userSelect: 'none'
  },
  level0: {
    background: amber[700]
  },
  level1: {
    background: amber[700]
  },
  level2: {
    background: lime[700]
  },
  level3: {
    background: green[600]
  },
  level4: {
    background: green[600]
  }
});


class PasswordStrength extends Component {

  checkStrength = input => {

    if (input.length < this.props.thresholdLength) {
      // Password is short
      return 0;
    }
    return zxcvbn(input).score;
  };

  render() {

    let {classes, className, value, onStrengthCheck, minStrength} = this.props;
    const strength = this.checkStrength(value);
    const valid = strength >= minStrength;
    if (onStrengthCheck) {
      onStrengthCheck({ strength, valid });
    }
    const label = this.props.scoreWords[strength];
    const StrengthCaption = (
      <div className={classnames(classes.root, classes[`level${strength}`], className)}>
        {label}
      </div>
    );

    return this.props.render({
      StrengthCaption,
      label,
      strength,
      value,
      valid
    });
  }
}

PasswordStrength.propTypes = {
  classes: PropTypes.object,
  className: PropTypes.string,
  value: PropTypes.string,
  render: PropTypes.func.isRequired,
  onStrengthCheck: PropTypes.func,
  scoreWords: PropTypes.arrayOf(PropTypes.string),
  thresholdLength: PropTypes.number,
  minStrength: PropTypes.number
};

PasswordStrength.defaultProps = {
  scoreWords: ['weak', 'okay', 'good', 'strong', 'very strong'],
  thresholdLength: 6,
  minStrength: 2
};

export default withStyles(styles)(PasswordStrength);


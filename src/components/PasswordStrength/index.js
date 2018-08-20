import React          from 'react';
import zxcvbn         from 'zxcvbn';
import { withStyles } from '@material-ui/core/styles';
import { classnames } from 'core/helpers/common';
import green          from '@material-ui/core/colors/green';
import lime           from '@material-ui/core/colors/lime';
import amber          from '@material-ui/core/colors/amber';

const scoreWords = ['weak', 'okay', 'good', 'strong', 'very strong'];

export const strengthLabel = count => {

  return scoreWords[count];
};

export const strengthIndicator = input => {

  const thresholdLength = 6;
  if (input.length < thresholdLength) {
    // Password is short
    return 0;
  }
  return zxcvbn(input).score;
};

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
    transition: '0.5s background linear'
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

const strengthCaption = ({classes, className, strength}) => {

  const label = strengthLabel(strength);
  return (
    <div className={classnames(classes.root, classes[`level${strength}`],className)}>
      {label}
    </div>
  );
};

export const StrengthCaption = withStyles(styles)(strengthCaption);


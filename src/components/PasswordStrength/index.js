import React          from 'react';
import { withStyles } from '@material-ui/core/styles';
import { classnames } from 'core/helpers/common';
import green          from '@material-ui/core/colors/green';
import lime           from '@material-ui/core/colors/lime';
import amber          from '@material-ui/core/colors/amber';

const hasNumber = value => {
  return new RegExp(/[0-9]/).test(value);
};

const hasMixed = value => {
  return new RegExp(/[a-z]/).test(value) &&
    new RegExp(/[A-Z]/).test(value);
};

const hasSpecial = value => {
  return new RegExp(/[!#@$%^&*)(+=._-]/).test(value);
};

export const strengthColor = count => {
  if (count < 2)
    return 'red';
  if (count < 3)
    return 'yellow';
  if (count < 4)
    return 'orange';
  if (count < 5)
    return 'lightgreen';
  if (count < 6)
    return 'green';
};

export const strengthAvatar = count => {

  if (count < 2)
    return '☹️';
  if (count < 3)
    return '😐';
  if (count < 4)
    return '🙂';
  if (count < 5)
    return '😀';
  if (count < 6)
    return '😁';
};

export const scoreWords = ['weak', 'weak', 'okay', 'good', 'strong'];

export const strengthLabel = count => {

  if (count < 2)
    return scoreWords[0];
  if (count < 3)
    return scoreWords[1];
  if (count < 4)
    return scoreWords[2];
  if (count < 5)
    return scoreWords[3];
  if (count < 6)
    return scoreWords[4];
};

export const strengthIndicator = value => {
  let strengths = 0;
  if (value.length >= 6)
    strengths++;
  if (value.length >= 8)
    strengths++;
  if (hasNumber(value))
    strengths++;
  if (hasSpecial(value))
    strengths++;
  if (hasMixed(value))
    strengths++;
  return strengths;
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
    background: amber[700]
  },
  level3: {
    background: lime[700]
  },
  level4: {
    background: green[600]
  },
  level5: {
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


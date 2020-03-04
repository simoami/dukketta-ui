import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import zxcvbn from 'zxcvbn'
import { withStyles } from '@material-ui/core/styles'
import classnames from 'classnames'
import green from '@material-ui/core/colors/green'
import lime from '@material-ui/core/colors/lime'
import amber from '@material-ui/core/colors/amber'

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
    userSelect: 'none',
  },
  level0: {
    background: amber[700],
  },
  level1: {
    background: amber[700],
  },
  level2: {
    background: lime[700],
  },
  level3: {
    background: green[600],
  },
  level4: {
    background: green[600],
  },
})

export const checkStrength = (input, minSize) => {
  // Password is short
  if (input.length < minSize) return 0
  const result = zxcvbn(input)
  return result.score
}

const PasswordStrength = ({ classes, className, scoreWords, value, onStrengthCheck, minStrength, thresholdLength, render }) => {
  const [strength, setStrength] = useState(0)

  useEffect(() => {
    setStrength(checkStrength(value, thresholdLength))
  }, [value, thresholdLength])

  const valid = strength >= minStrength
  if (onStrengthCheck) {
    onStrengthCheck({ strength, valid })
  }
  const label = scoreWords[strength]
  const StrengthCaption = (
    <div className={classnames(classes.root, classes[`level${strength}`], className)}>
      {label}
    </div>
  )

  return render ? render({
    StrengthCaption,
    label,
    strength,
    value,
    valid,
  }) : StrengthCaption
}

PasswordStrength.propTypes = {
  classes: PropTypes.object,
  className: PropTypes.string,
  value: PropTypes.string,
  render: PropTypes.func,
  onStrengthCheck: PropTypes.func,
  scoreWords: PropTypes.arrayOf(PropTypes.string),
  thresholdLength: PropTypes.number,
  minStrength: PropTypes.number,
}

PasswordStrength.defaultProps = {
  scoreWords: ['weak', 'okay', 'good', 'strong', 'very strong'],
  thresholdLength: 6,
  minStrength: 2,
}

export default withStyles(styles)(PasswordStrength)

import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles, FormLabel as MuiFormLabel, Typography, withStyles } from '@material-ui/core'
import { red } from '@material-ui/core/colors'
import cn from 'classnames'

const useStyles = makeStyles(theme => ({
  rootInline: {
    marginBottom: 0,
    width: '50%',
    paddingRight: theme.spacing(1.5),
    flexShrink: 0,
  },
  rootNotInline: {
    fontWeight: 'normal',
    paddingRight: theme.spacing(2),
    marginBottom: theme.spacing(1),
  },
  primary: {
    lineHeight: 1.3,
  },
  secondary: {
    color: theme.palette.text.secondary,
    marginTop: theme.spacing(1),
  },
  secondaryWithoutPrimary: {
    marginTop: 0,
  },
  requiredBadge: {
    display: 'inline-block',
    background: red[500],
    opacity: 0.8,
    width: 5,
    height: 5,
    borderRadius: 5,
    textIndent: '-9999em',
    verticalAlign: 'super',
  },
}))

const FormLabel = withStyles(theme => ({
  root: {
    color: theme.palette.text.primary,
    '&$disabled': {
      color: theme.palette.text.secondary,
    },
  },
  disabled: {},
}))(MuiFormLabel)

const FieldRequiredBadge = () => {
  const classes = useStyles()
  return <span className={classes.requiredBadge} />
}
export const FieldDescription = ({ htmlFor, inline, primary, secondary, disabled, required, children, ...props }) => {
  const classes = useStyles()
  const className = cn({
    [classes.rootNotInline]: !inline,
    [classes.rootInline]: inline,
  })
  return (
    <FormLabel htmlFor={htmlFor} className={className} disabled={disabled} {...props}>
      {primary ? (
        <span className={classes.primary}>
          {primary}
          {required ? (<>&thinsp;<FieldRequiredBadge /></>) : null}
        </span>
      ) : undefined}
      {secondary ? <Typography className={cn(classes.secondary, { [classes.secondaryWithoutPrimary]: !primary })} variant="body2">{secondary}</Typography> : undefined}
    </FormLabel>
  )
}

FieldDescription.propTypes = {
  htmlFor: PropTypes.string,
  inline: PropTypes.bool,
  disabled: PropTypes.bool,
  required: PropTypes.bool,
  primary: PropTypes.node,
  secondary: PropTypes.node,
}

import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { makeStyles, Chip } from '@material-ui/core'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import { Trans } from 'react-i18next'

const useStyles = makeStyles(theme => ({
  root: {
    marginTop: theme.spacing(1.5),
    marginLeft: -theme.spacing(1),
    fontWeight: theme.typography.fontWeightMedium,
    border: 'none',
    cursor: 'pointer',
    borderRadius: 3,
    '&:hover,&:focus': {
      backgroundColor: theme.palette.action.hover,
      '& *': {
        textDecoration: 'underline',
      },
    },
  },
}))
const BackButton = ({ label, to, ...rest }) => {
  const classes = useStyles()
  const props = { label: label || <Trans i18nKey="common.actions.back" />, ...rest }
  if (to) {
    props.to = to
    props.component = Link
  }
  return (
    <Chip
      className={classes.root}
      variant="outlined"
      color="secondary"
      icon={<ArrowBackIcon />}
      {...props}
    />
  )
}

BackButton.propTypes = {
  label: PropTypes.string,
  to: PropTypes.string,
}

export default BackButton

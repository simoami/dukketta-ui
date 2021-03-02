import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { Link } from 'react-router-dom'
import { makeStyles, Chip } from '@material-ui/core'
import { FiArrowUpRight as LinkIcon } from 'react-icons/fi'

const useStyles = makeStyles((theme) => ({
  root: {
    border: 'none',
    cursor: 'pointer',
    borderRadius: theme.shape.borderRadius,
    height: theme.spacing(3),
    color: theme.palette.text.secondary,
    '&:hover,&:focus': {
      backgroundColor: theme.palette.action.hover,
      '& *': {
        textDecoration: 'underline',
      },
    },
  },
}))
const GoToProjectButton = ({ to, className, ...rest }) => {
  const classes = useStyles()
  const props = { label: (<span>Go to Project <LinkIcon /></span>), ...rest }
  if (to) {
    props.to = to
    props.component = Link
  }
  return (
    <Chip
      className={cn(className, classes.root)}
      variant="default"
      {...props}
    />
  )
}

GoToProjectButton.propTypes = {
  to: PropTypes.string,
}

export default GoToProjectButton

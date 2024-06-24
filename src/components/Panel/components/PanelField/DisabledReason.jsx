import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core'
import HelpIcon from '@/components/HelpIcon'

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    marginLeft: theme.spacing(1),
  },
}))

export const DisabledReason = ({ text }) => {
  const classes = useStyles()
  return <HelpIcon className={classes.root} text={text} />
}

DisabledReason.propTypes = {
  text: PropTypes.string,
}

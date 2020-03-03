import React from 'react'
import { PropTypes } from 'prop-types'
import { useLocation } from 'react-router-dom'
import { makeStyles } from '@material-ui/core/styles'

const useStyles = makeStyles(theme => ({
  skipToContent: {
    position: 'absolute',
    padding: theme.spacing(1, 2),
    marginLeft: theme.spacing(1),
    background: theme.palette.common.white,
    color: theme.palette.common.black,
    outline: 'none',
    top: -46,
    zIndex: theme.zIndex.drawer + 102,
    boxShadow: theme.shadows[2],
    overflow: 'hidden',
    border: '2px solid transparent',
    borderRadius: '0 0 6px 6px',
    transition: theme.transitions.create('top', {
      easing: theme.transitions.easing.cinematic,
      duration: theme.transitions.duration.short,
    }),
    '&:focus': {
      top: -2,
      borderColor: theme.palette.secondary.main,
    },
  },
}))

const SkipToContent = ({ children, href }) => {
  const classes = useStyles()
  const location = useLocation()

  return (
    <a className={classes.skipToContent} href={`${location.pathname}${href}`}>
      {children}
    </a>
  )
}

SkipToContent.propTypes = {
  children: PropTypes.node.isRequired,
  href: PropTypes.string.isRequired,
}

SkipToContent.defaultProps = {
  children: 'Skip to content',
}

SkipToContent.displayName = 'SkipToContent'

export default SkipToContent

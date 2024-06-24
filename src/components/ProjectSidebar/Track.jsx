import React from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'

export const Track = withStyles(theme => ({
  root: {
    display: 'flex',
  },
  track: {
    width: 12,
    height: 12,
    borderColor: theme.palette.grey[400],
    borderWidth: 1,
    borderStyle: 'none none solid solid',
    borderBottomLeftRadius: 4,
    margin: '-3px 2px 0 4px',
  },
}))(function Track({ classes, children }) { return (<div className={classes.root}><span className={classes.track} />{children}</div>) })

Track.propTypes = {
  classes: PropTypes.any,
  children: PropTypes.element,
}

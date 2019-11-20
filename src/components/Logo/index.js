/**
 * Logo
 */

import React from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import { Link } from 'react-router-dom'
import cn from 'classnames'
import logoLight from './logo-light.png'
import logoDark from './logo-dark.png'

/* component styles */
const styles = theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    '& a': { lineHeight: 0 },
  },
  logo: {
    width: 100,
  },
  gutters: theme.mixins.gutters(),
})

function Logo ({ className, classes, dark, noGutters, ...props }) {
  return (
    <div
      className={cn(
        classes.root,
        className, {
          [classes.gutters]: !noGutters === true,
        })}
      {...props}
    >
      <Link to="/"><img className={classes.logo} src={dark ? logoDark : logoLight} alt="DUKKETTA" /></Link>
    </div>
  )
}

Logo.propTypes = {
  dark: PropTypes.bool,
}

export default withStyles(styles)(Logo)
// export default Logo;

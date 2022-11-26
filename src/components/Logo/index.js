/**
 * Logo
 */

import React from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import { Link } from 'react-router-dom'
import cn from 'classnames'
import logoHorizLight from './logo-light.png'
import logoHorizDark from './logo-dark.png'
import logoCircle from './logo-circle.png'

const logos = {
  horiz: {
    light: logoHorizLight,
    dark: logoHorizDark,
  },
  vert: {
    light: logoCircle,
    dark: logoCircle,
  },
}

/* component styles */
const styles = (theme) => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    '& a': { lineHeight: 0 },
    '& img': { width: 100 },
  },
  logoHoriz: {
    // width: 100,
  },
  logoVert: {
    // width: 60,
  },
  gutters: theme.mixins.gutters(),
})

function Logo({ className, classes, dark, vertical, noGutters, size = 24, ...props }) {
  return (
    <div
      className={cn(classes.root, className, {
        [classes.gutters]: !noGutters === true,
      })}
      {...props}
    >
      <Link to="/">
        <img
          className={vertical ? classes.logoVert : classes.logoHoriz}
          src={logos[vertical ? 'vert' : 'horiz'][dark ? 'dark' : 'light']}
          style={{ [vertical ? 'width' : 'height']: size }}
          alt="DUKKETTA"
        />
      </Link>
    </div>
  )
}

Logo.propTypes = {
  dark: PropTypes.bool,
  vertical: PropTypes.bool,
  size: PropTypes.number,
}

export default withStyles(styles)(Logo)
// export default Logo;

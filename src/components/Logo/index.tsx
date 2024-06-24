/**
 * Logo
 */

import { FC } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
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
const useStyles = makeStyles((theme) => ({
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
}))

interface FCProps {
  className?: string
  dark?: boolean
  vertical?: boolean
  noGutters?: boolean
  size?: number
}

const Logo: FC<FCProps> = ({ className, dark, vertical, noGutters, size = 24, ...props }) => {
  const classes = useStyles()
  return (
    <div
      className={cn(classes.root, className, {
        [classes.gutters]: !noGutters,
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

export default Logo

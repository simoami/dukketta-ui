import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core/styles'
import { Typography, Link } from '@material-ui/core'

const useStyles = makeStyles(theme => ({
  root: {
    borderTop: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(3),
  },
  links: {
    float: 'right',
  },
  logo: {
    margin: '0 auto',
  },
}))

const Footer = props => {
  const { className, ...rest } = props

  const classes = useStyles()

  return (
    <footer
      {...rest}
      className={cn(classes.root, className)}
    >
      <Typography component="div" variant="body2" align="right" className={classes.links}>
        Copyright &copy; {1900 + new Date().getYear()}{' '}
        <Link
          color="secondary"
          href="https://dukketta.com/"
          target="_blank"
        >
          Dukketta
        </Link>
      </Typography>
    </footer>
  )
}

Footer.propTypes = {
  className: PropTypes.string,
}

export default Footer

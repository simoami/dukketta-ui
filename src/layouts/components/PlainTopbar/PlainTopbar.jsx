import React from 'react'
import cn from 'classnames'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { AppBar, Toolbar } from '@material-ui/core'
import Logo from '@/components/Logo'

const useStyles = makeStyles((theme) => ({
  root: {
    backgroundColor: 'transparent',
  },
  header: {
    padding: theme.spacing(2),
    '& a': {
      color: '#1976d2',
    },
  },
  secondary: {
    textAlign: 'right',
  },
  logo: {
    display: 'flex',
    justifyContent: 'center',
    [theme.breakpoints.down('sm')]: {
      flex: 1,
    },
  },
}))

const PlainTopbar = (props) => {
  const { className, darkLogo, ...rest } = props

  const classes = useStyles()

  return (
    <AppBar
      {...rest}
      className={cn(classes.root, className)}
      elevation={0}
      color="inherit"
      position="fixed"
    >
      <Toolbar>
        <Logo noGutters className={classes.logo} dark={darkLogo} />
        {/* <span style={{ flex: 1 }} /> */}
        {/* <Grid item xs={6} className={classes.secondary}>Existing account? <Link color="secondary" href="/auth/login">Log in</Link> instead</Grid> */}
      </Toolbar>
    </AppBar>
  )
}

PlainTopbar.propTypes = {
  className: PropTypes.string,
  darkLogo: PropTypes.bool,
}

export default PlainTopbar

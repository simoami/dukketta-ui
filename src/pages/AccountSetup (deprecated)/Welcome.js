import React from 'react'
// import PropTypes from 'prop-types'
import { Helmet } from 'react-helmet'
import { Trans } from 'react-i18next'
import { makeStyles } from '@material-ui/core/styles'
import Grid from '@material-ui/core/Grid'
import Button from '@material-ui/core/Button'
import Divider from '@material-ui/core/Divider'
import Typography from '@material-ui/core/Typography'
import Link from '@material-ui/core/Link'
import EmptyState from '@/components/EmptyState'
import CongratsImage from '@/components/SvgIcons/EmptyStates/Congrats'

const useStyles = makeStyles((theme) => ({
  emptyStateContainer: {
    marginBottom: '7vh',
  },
  container: {
    textAlign: 'center',
    margin: '7vh auto',
    maxWidth: 400,
    '& a': {
      color: theme.palette.text.secondary,
      borderBottom: `1px dotted ${theme.palette.text.secondary}`,
    },
  },
}))

const emptyStateProps = {
  header: <Trans i18nKey="account.setup.step1.title" />,
  description: <Trans i18nKey="account.setup.step1.description" />,
  image: <CongratsImage />,
  imageWidth: 167,
  imageHeight: 91,
  primaryAction: (
    <Button variant="outlined" color="primary" component={Link} to="2">
      Get Started
    </Button>
  ),
}

const Welcome = () => {
  const classes = useStyles()
  return (
    <>
      <Helmet title="Welcome to Dukketta" />
      <Grid container spacing={2} className={classes.container}>
        <EmptyState className={classes.emptyStateContainer} {...emptyStateProps} />
        <Grid item xs={12}>
          <Divider />
        </Grid>
        <Grid item xs={12}>
          <Typography variant="caption">
            By continuing, you agree to the{' '}
            <Link color="secondary" href="/terms">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link color="secondary" href="/terms">
              Privacy Policy
            </Link>
            .
          </Typography>
        </Grid>
      </Grid>
    </>
  )
}

Welcome.propTypes = {}

export default Welcome

import React, { useEffect, useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import SkipToContent from 'components/SkipToContent'
import { Typography, Grid, IconButton } from '@material-ui/core'
import ArrowBackIcon from '@material-ui/icons/ArrowBack'
import { withRouter } from 'react-router-dom'
import { compose } from 'recompose'
import QuoteSymbolImage from 'components/SvgIcons/QuoteSymbol'
import { PlainTopbar } from '../components'
import bgImage from './bg2.jpg'

const useStyles = makeStyles(theme => ({
  root: {
    backgroundColor: theme.palette.background.default,
    height: '100%',
  },
  content: {
    height: '100%',
    overflow: 'auto',
    display: 'flex',
    flexDirection: 'column',
  },
  contentHeader: {
    display: 'flex',
    alignItems: 'center',
    paddingTop: theme.spacing(5),
    paddingBototm: theme.spacing(2),
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
  },
  contentBody: {
    flexGrow: 1,
    display: 'flex',
    alignItems: 'center',
    [theme.breakpoints.down('md')]: {
      justifyContent: 'center',
    },
  },
  grid: {
    height: '100%',
  },
  quoteContainer: {
    [theme.breakpoints.down('md')]: {
      display: 'none',
    },
  },
  quote: {
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundImage: `url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    position: 'relative',
    '&:before': {
      content: '""',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'rgba(5, 40, 58, 0.5)',
      position: 'absolute',
    },
  },
  quoteInner: {
    textAlign: 'center',
    flexBasis: 400,
    zIndex: 1,
    position: 'relative',
  },
  quoteImage: {
    position: 'absolute',
    left: -24,
    top: 0,
    width: 32,
    height: 32,
    lineHeight: 1,
    color: 'rgba(255,255,255,0.2)',
  },
  quoteText: {
    color: theme.palette.common.white,
    fontWeight: 300,
  },
  name: {
    marginTop: theme.spacing(3),
    color: theme.palette.common.white,
  },
  bio: {
    color: theme.palette.common.white,
  },
  iconButton: {
    fontSize: theme.typography.pxToRem(32),
  },
}))

const quotes = [
  {
    message: 'Wisdom is not a product of schooling but of the lifelong attempt to acquire it',
    name: 'Albert Einstein',
  },
  {
    message: 'Live as if you were to die tomorrow. Learn as if you were to live forever',
    name: 'Mahatma Gandhi',
  },
  {
    message: 'Tell me and I forget, teach me and I may remember, involve me and I learn',
    name: 'Benjamin Franklin',
  },
  {
    message: 'Study hard what interests you the most in the most undisciplined, irreverent and original manner possible',
    name: 'Richard Feynman',
  },
  {
    message: 'It is important that students bring a certain ragamuffin, barefoot irreverence to their studies; they are not here to worship what is known, but to question it',
    name: 'Jacob Bronowski',
  },
]

function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length)
  return quotes[index]
}

const Brand = ({ children, history, viewStore }) => {
  const classes = useStyles()

  const handleBack = useCallback(() => {
    history.goBack()
  }, [history])

  useEffect(() => {
    viewStore.hideLoadingMask()
  }, [viewStore])

  const quote = getRandomQuote()

  return (
    <>
      <SkipToContent href="#main-content" />
      <div className={classes.root}>
        <PlainTopbar darkLogo />
        <main id="main-content" className={classes.content}>
          <Grid
            className={classes.grid}
            container
          >
            <Grid
              className={classes.quoteContainer}
              item
              lg={5}
            >
              <div className={classes.quote}>
                <div className={classes.quoteInner}>
                  <QuoteSymbolImage className={classes.quoteImage} />
                  <Typography
                    className={classes.quoteText}
                    variant="h5"
                  >
                    {quote.message}
                  </Typography>
                  <div className={classes.person}>
                    <Typography
                      className={classes.name}
                      variant="body1"
                    >
                      —&nbsp;{quote.name}
                    </Typography>
                    <Typography
                      className={classes.bio}
                      variant="caption"
                    >
                      {quote.title}
                    </Typography>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid
              className={classes.content}
              item
              lg={7}
              xs={12}
            >
              <div className={classes.contentHeader}>
                <IconButton onClick={handleBack}>
                  <ArrowBackIcon className={classes.iconButton} />
                </IconButton>
              </div>
              <div className={classes.contentBody}>
                {children}
              </div>
            </Grid>
          </Grid>
        </main>
      </div>
    </>
  )
}

Brand.propTypes = {
  children: PropTypes.node,
  viewStore: PropTypes.object.isRequired,
}

export default compose(
  inject('viewStore'),
  withRouter
)(Brand)

import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { inject } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import { SkipToContent } from '@/components/SkipToContent'
import { PlainTopbar, Footer } from '../components'

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    backgroundColor: theme.palette.background.default,
    height: '100%',
  },
  content: {
    flex: '1 1 auto',
    // height: '100%',
  },
}))

const Minimal = ({ children, viewStore }) => {
  const classes = useStyles()

  useEffect(() => {
    viewStore.hideLoadingMask()
  }, [viewStore])

  return (
    <>
      <SkipToContent href="#main-content" />
      <div className={classes.root}>
        <PlainTopbar />
        <main id="main-content" className={classes.content}>
          {children}
        </main>
        <Footer />
      </div>
    </>
  )
}

Minimal.propTypes = {
  children: PropTypes.node,
  viewStore: PropTypes.object.isRequired,
}

export default inject('viewStore')(Minimal)

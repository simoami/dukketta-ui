import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { inject } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import SkipToContent from 'components/SkipToContent'
import { PlainTopbar } from '../components'

const useStyles = makeStyles(theme => ({
  root: {
    paddingTop: 48,
    backgroundColor: theme.palette.background.default,
    height: '100%',
  },
  content: {
    height: '100%',
    overflow: 'auto',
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
      </div>
    </>
  )
}

Minimal.propTypes = {
  children: PropTypes.node,
  viewStore: PropTypes.object.isRequired,
}

export default inject('viewStore')(Minimal)

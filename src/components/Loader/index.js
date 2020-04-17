import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import EmptyState from 'components/EmptyState'
import { makeStyles, fade } from '@material-ui/core'

const useStyles = makeStyles(theme => ({
  backdropWrapper: {
    zIndex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    margin: 'auto',
    width: '100%',
    height: '100%',

    '& $loader': {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: '100%',
    },
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: fade(theme.palette.common.white, 0.9),

  },
  loader: {
    position: 'relative',
  },
}))

const Loader = ({ backdrop, content }) => {
  const classes = useStyles()
  return (
    <div className={cn(classes.root, {
      [classes.backdropWrapper]: backdrop,
    })}
    >
      {backdrop && <div className={classes.backdrop} />}
      <div className={classes.loader}>
        <EmptyState description={content} isLoading />
      </div>
    </div>
  )
}

Loader.propTypes = {
  backdrop: PropTypes.bool,
  content: PropTypes.string,
}

export default Loader

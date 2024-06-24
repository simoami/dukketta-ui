import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import EmptyState from '@/components/EmptyState'
import { makeStyles, fade } from '@material-ui/core'

const useStyles = makeStyles((theme) => ({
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
    transition: theme.transitions.create('opacity'),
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
    background: fade(theme.palette.common.white, 0.8),
  },
  inactive: {
    pointerEvents: 'none',
    opacity: 0,
  },
  loader: {
    position: 'relative',
  },
}))

const Loader = ({ backdrop, content, active = true }) => {
  const classes = useStyles()
  return (
    <div
      className={cn(classes.root, {
        [classes.backdropWrapper]: backdrop,
        [classes.inactive]: !active,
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
  content: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  active: PropTypes.bool,
}

export default Loader

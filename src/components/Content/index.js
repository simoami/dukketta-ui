import React, { useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/styles'
import cn from 'classnames'
import ScrollView from 'components/ScrollView'

/* component styles */
const useStyles = makeStyles(theme => ({
  root: {
    height: '100%',
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.palette.background.default,
    minWidth: 0, // So the Typography noWrap works
  },
  gutters: theme.mixins.gutters(),
  toolbar: {
    minHeight: theme.mixins.toolbar.minHeight,
    position: 'relative',
  },
  scrollView: {
    flex: 1,
    boxSizing: 'border-box',
    '-webkit-overflow-scrolling': 'touch',
  },
  shadow: {
    boxShadow: '0 2px 4px rgba(0,0,0,0.04)',
    zIndex: 1,
  },
}))

const Content = ({ children, topToolbar, ...props }) => {
  const classes = useStyles()
  const [shadow, setShadow] = useState(false)
  const hasShadow = topToolbar && shadow

  const onScroll = useCallback((pos) => {
    const hasShadow = pos > 0
    if (topToolbar && shadow !== hasShadow) {
      setShadow(hasShadow)
    }
  })

  return (
    <main className={classes.root} {...props}>
      <div className={classes.toolbar} />
      {topToolbar &&
        <div className={cn({ [classes.toolbar]: true, [classes.shadow]: hasShadow })}>
          {topToolbar}
        </div>}
      <ScrollView className={classes.scrollView} onScroll={onScroll}>
        {children}
      </ScrollView>
    </main>
  )
}

Content.propTypes = {
  topToolbar: PropTypes.object,
}

Content.defaultProps = {}

export default Content

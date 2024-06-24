import React, { useState, useCallback, FC, ReactNode } from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import cn from 'classnames'
import ScrollView from '@/components/ScrollView'

/* component styles */
const useStyles = makeStyles((theme) => ({
  root: {
    height: '100%',
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.palette.background.default,
    minWidth: 0, // So the Typography noWrap works
  },
  gutters: theme.mixins.gutters(),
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

interface ContentProps {
  children?: ReactNode
  topToolbar?: ReactNode
}
const Content: FC<ContentProps> = ({ children, topToolbar, ...props }) => {
  const classes = useStyles()
  const [shadow, setShadow] = useState(false)
  const hasShadow = topToolbar && shadow

  const onScroll = useCallback(
    (pos) => {
      const hasShadow = pos > 0
      if (topToolbar && shadow !== hasShadow) {
        setShadow(hasShadow)
      }
    },
    [shadow, topToolbar],
  )

  return (
    <main className={classes.root} {...props}>
      {topToolbar ? <div className={cn({ [classes.shadow]: hasShadow })}>{topToolbar}</div> : null}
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

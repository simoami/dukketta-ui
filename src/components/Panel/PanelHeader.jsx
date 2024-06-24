import React from 'react'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core'
import cn from 'classnames'
import HelpIcon from '@/components/HelpIcon'

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    // color: theme.standard,// 'rgb(100, 85, 116)',
    lineHeight: 1,
    position: 'relative',
    borderBottom: `1px solid ${theme.palette.grey[300]}`,
    borderRadius: theme.spacing(0.5, 0.5, 0, 0),
    backgroundColor: '#f2f6f7', // theme.standards.colors.gray[100],
    padding: theme.spacing(1.5, 2),
    minHeight: 48,
    boxSizing: 'border-box',
  },
  title: {
    display: 'flex',
    alignItems: 'center',
    textTransform: 'uppercase',
    fontSize: 13,
    fontWeight: 500,
    color: '#4b5452',
  },
  withButtons: {
    padding: theme.spacing(1, 1, 1, 2),
  },
}))

export const PanelHeader = ({ children, title, help, hasButtons, ...props }) => {
  const classes = useStyles()
  return (
    <div className={cn(classes.root, { [classes.withButtons]: hasButtons })} {...props}>
      <div className={classes.title}>
        {title}
        {help && <HelpIcon text={help} placement="right" />}
      </div>
      {children}
    </div>
  )
}

PanelHeader.propTypes = {
  title: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  help: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  hasButtons: PropTypes.bool,
}

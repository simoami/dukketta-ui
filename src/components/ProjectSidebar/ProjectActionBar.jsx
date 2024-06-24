import React from 'react'
import PropTypes from 'prop-types'
import { fade, withStyles, Chip } from '@material-ui/core'
import cn from 'classnames'

const ProjectActionBar = withStyles((theme) => ({
  bar: {
    // background: '#f4f7f6',
    marginTop: theme.spacing(-6.4),
    marginBottom: theme.spacing(1),
    padding: theme.spacing(1.5, 1, 1.5, 2),
    display: 'flex',
    justifyContent: 'flex-end',
    // borderTop: `1px solid ${theme.palette.divider}`,
    borderBottom: `1px solid ${theme.palette.divider}`,
    // background: darken(theme.palette.common.white, 0.03),
  },
  chip: {
    // flex: 1,
    borderRadius: theme.shape.borderRadius,
    border: 'none',
    background: fade(theme.palette.common.black, 0.05),
    fontSize: '70%',
    width: 40,
    height: 22,
    '& svg': {
      margin: 0,
      // width: 14,
      // height: 14,
      // color: theme.palette.secondary.main,
    },
    '& span': {
      display: 'none',
    },
  },
  active: {
    color: theme.palette.common.white,
    background: theme.palette.secondary.main,
  },
}))(function ProjectActionBar({ classes, actions }) {
  return (
    <div className={classes.bar}>
      {actions.map(({ id, label, active, ...other }) => (
        <Chip
          key={`action-${id}`}
          className={cn(classes.chip, { [classes.active]: active })}
          color={active ? 'secondary' : 'default'}
          size="small"
          {...other}
        />
      ))}
    </div>
  )
})

ProjectActionBar.propTypes = {
  actions: PropTypes.arrayOf(PropTypes.object),
}

export default ProjectActionBar

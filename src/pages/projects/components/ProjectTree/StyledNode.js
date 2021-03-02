import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles, Typography } from '@material-ui/core'
import TreeNode from './TreeNode'

const useTreeItemStyles = makeStyles((theme) => ({
  root: {
    // color: theme.palette.text.secondary,
    lineHeight: '30px',
    position: 'relative',
    // '& > $content:before': {
    //   position: 'absolute',
    //   content: '""',
    //   display: 'block',
    //   pointerEvents: 'none',
    //   top: 3,
    //   left: 0,
    //   height: 20,
    //   width: 4,
    //   background: 'transparent',
    //   borderRadius: '0 2px 2px 0',
    // },
    // '&:focus > $content:before,&:hover > $content:before': {
    //   backgroundColor: fade(theme.palette.secondary.main, 0.5),
    // },
    // '&$selected > $content:before': {
    //   background: theme.palette.secondary.main,
    // },
    '&:hover > $content, &:focus > $content': {
      backgroundColor: theme.palette.action.hover,
    },
    '&$selected > $content': {
      // color: theme.palette.common.white,
      '& $label': {
        backgroundColor: 'transparent',
        fontWeight: theme.typography.fontWeightMedium,
      },
    },
    '&:focus > $content $label, &:hover > $content $label': {
      backgroundColor: 'transparent',
    },
    '&$selected > $content $label:hover, &$selected:focus > $content $label': {
      backgroundColor: 'transparent',
    },
  },
  content: {
    // color: theme.palette.text.secondary,
    borderTopRightRadius: theme.spacing(2),
    borderBottomRightRadius: theme.spacing(2),
    paddingRight: theme.spacing(1),
    // '$expanded > &': {
    //   fontWeight: theme.typography.fontWeightRegular,
    // },
    boxSizing: 'border-box',
  },
  group: {
    marginLeft: 0,
    '& $content': {
      // paddingLeft: theme.spacing(2),
    },
  },
  expanded: {},
  selected: {},
  label: {
    // fontWeight: 'inherit',
    color: 'inherit',
  },
  labelRoot: {
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0.5, 0),
  },
  labelIcon: {
    marginRight: theme.spacing(1),
  },
  labelText: {
    // ...theme.typography.body2,
    fontSize: theme.typography.pxToRem(12),
    // fontSize: 14,
    // fontWeight: theme.typography.fontWeightRegular,
    flexGrow: 1,
  },
  indent0: {
    paddingLeft: 0,
  },
  indent1: {
    paddingLeft: theme.spacing(2),
  },
  indent2: {
    paddingLeft: theme.spacing(4),
  },
  indent3: {
    paddingLeft: theme.spacing(6),
  },
}))

function StyledNode(props) {
  const classes = useTreeItemStyles()
  const { labelText, level = 0, labelIcon: LabelIcon, labelInfo, color, bgColor, ...other } = props

  const icon = LabelIcon
    ? React.cloneElement(LabelIcon, {
      color: 'inherit',
      className: classes.labelIcon,
    })
    : null

  return (
    <TreeNode
      label={
        <div className={classes.labelRoot}>
          {icon}
          <div className={classes.labelText}>
            {labelText}
          </div>
          <Typography variant="caption" color="inherit">
            {labelInfo}
          </Typography>
        </div>
      }
      classes={{
        root: classes.root,
        content: cn(classes.content, classes[`indent${String(level)}`]),
        expanded: classes.expanded,
        selected: classes.selected,
        group: classes.group,
        label: classes.label,
      }}
      {...other}
    />
  )
}

StyledNode.propTypes = {
  bgColor: PropTypes.string,
  color: PropTypes.string,
  labelIcon: PropTypes.elementType.isRequired,
  labelInfo: PropTypes.string,
  labelText: PropTypes.string.isRequired,
  level: PropTypes.number,
}

export default StyledNode

import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core'
import InfoIcon from '@/components/SvgIcons/Alert/Info'
import ErrorIcon from '@/components/SvgIcons/Alert/Error'
import SuccessIcon from '@/components/SvgIcons/Alert/Success'
import WarningIcon from '@/components/SvgIcons/Alert/Warning'
import PowerFeaturesIcon from '@/components/SvgIcons/Alert/PowerFeatures'

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    fontSize: theme.typography.pxToRem(15),
    boxShadow: 'rgba(37, 11, 54, 0.04) 0px 2px 0px',
    padding: theme.spacing(2),
    borderBottom: `1px solid ${theme.palette.grey[300]}`,
    background: '#ffffff',
    marginBottom: 1,
  },
  muted: {
    backgroundColor: '#F5F9F9',
    borderColor: '#B2B5B4',
    '& $icon': {
      color: '#545454',
    },
  },
  info: {
    backgroundColor: '#f5fafe',
    borderColor: '#a6bbce',
    '& $icon': {
      color: '#5688b5',
    },
  },
  success: {
    backgroundColor: '#f8fcf7',
    borderColor: '#57be8c',
    '& $icon': {
      color: '#3EA573',
    },
  },
  warning: {
    backgroundColor: '#fffdf7',
    borderColor: '#e6bc21',
    '& $icon': {
      color: '#e6bc23',
    },
  },
  error: {
    backgroundColor: '#FDF6F5',
    borderColor: '#FA5849',
    '& $icon': {
      color: '#e03e2f',
    },
  },
  beta: {
    // background: 'linear-gradient(90deg, #F868BC, #6C5FC7)',
    // color: theme.palette.common.white,
    backgroundColor: '#F8F2FB',
    borderColor: '#A251C8',
  },
  icon: {
    margin: theme.spacing(0.4, 1.5, 0.5, 0),
  },
  content: {
    lineHeight: 1.5,
    flexGrow: 1,
    position: 'relative',
    margin: 'auto',
  },
}))

const defaultIconMapping = {
  success: SuccessIcon,
  warning: WarningIcon,
  error: ErrorIcon,
  info: InfoIcon,
  muted: PowerFeaturesIcon,
  beta: PowerFeaturesIcon,
}

export const PanelAlert = ({ type = 'info', iconSize, children, ...props }) => {
  const classes = useStyles()
  const IconComp = defaultIconMapping[type]
  const iconProps = type === 'beta' ? { gradient: true, withShine: true } : {}
  return (
    <div className={cn(classes.root, classes[type])} {...props}>
      {IconComp && <IconComp className={classes.icon} fontSize={iconSize} {...iconProps} />}
      <span className={classes.content}>{children}</span>
    </div>
  )
}

PanelAlert.propTypes = {
  type: PropTypes.oneOf(['muted', 'info', 'warning', 'success', 'error', 'beta']),
  iconSize: PropTypes.oneOf(['default', 'inherit', 'small', 'large']),
}

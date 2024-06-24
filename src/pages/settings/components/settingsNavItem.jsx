import React from 'react'
import PropTypes from 'prop-types'
import { withStyles, fade } from '@material-ui/core'
import { NavLink } from 'react-router-dom'
import Badge from '@/components/Badge'
import FeatureBadge from '@/components/FeatureBadge'

const SettingsNavItem = ({ badge, label, index, id, ...props }) => {
  const renderedBadge = badge === 'new' ? <FeatureBadge type="new" /> : <Badge text={badge} />

  return (
    <StyledNavItem exact={index} {...props}>
      {label}
      {badge ? renderedBadge : null}
    </StyledNavItem>
  )
}

const StyledNavItem = withStyles((theme) => ({
  root: {
    display: 'block',
    color: theme.palette.text.secondary,
    fontSize: 14,
    lineHeight: ' 30px',
    position: 'relative',
    '&.active': {
      color: theme.palette.text.primary,
      '&:before': {
        background: theme.palette.secondary.main,
      },
    },
    '&:hover,&:focus,&:active': {
      color: theme.palette.text.primary,
      outline: 'none',
    },
    '&:focus:before': {
      backgroundColor: fade(theme.palette.secondary.main, 0.5),
    },
    '&.focus-visible': {
      outline: 'none',
      background: '#f2eff5',
      padding: theme.spacing(0, 2),
      margin: theme.spacing(0, -2),
      borderRadius: 3,
      '&:before': {
        left: -15,
      },
    },
    '&:before': {
      position: 'absolute',
      content: '""',
      display: 'block',
      pointerEvents: 'none',
      top: 4,
      left: -30,
      height: 20,
      width: 4,
      background: 'transparent',
      borderRadius: '0 2px 2px 0',
    },
  },
}))(function StyledNavItem({ classes, children, ...props }) {
  return (
    <NavLink className={classes.root} {...props}>
      {children}
    </NavLink>
  )
})

SettingsNavItem.propTypes = {
  to: PropTypes.string,
  badge: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  label: PropTypes.node,
  index: PropTypes.bool,
  id: PropTypes.string,
  onClick: PropTypes.func,
}

export default SettingsNavItem

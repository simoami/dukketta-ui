import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core/styles'
import Badge from '@material-ui/core/Badge'
import CheckIcon from '@material-ui/icons/Check'
import IconButton from '@material-ui/core/IconButton'
import MUIAvatar from '@material-ui/core/Avatar'
import { fade } from '@material-ui/core/styles/colorManipulator'
import { getInitials, stringToHslColor } from 'core/helpers/common'

const useStyles = makeStyles(theme => ({
  avatarContainer: {
    position: 'relative',
    display: 'inline-block',
  },
  muiAvatar: {
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.fontWeightMedium,
    backfaceVisibility: 'hidden',
    willChange: 'transform',
    transition: theme.transitions.create('transform', {
      duration: theme.transitions.duration.standard * 2,
      easing: 'cubic-bezier(1, 1.85, 0.65, 0.54)',
    }),
    '$selected &': {
      transform: 'rotateY(180deg)',
    },
  },
  avatarOverlay: {
    position: 'absolute',
    backgroundColor: theme.palette.secondary.main,
    left: 0,
    top: 0,
    opacity: '0.9',
    pointerEvents: 'none',
    transformStyle: 'preserve-3d',
    transform: 'rotateY(180deg)',
    backfaceVisibility: 'hidden',
    willChange: 'transform',
    transition: theme.transitions.create('transform', {
      duration: theme.transitions.duration.standard * 2,
      easing: 'cubic-bezier(1, 1.85, 0.65, 0.54)',
    }),
    '$selected &': {
      transform: 'rotateY(0deg)',
    },
  },
  disabled: {
    backgroundColor: theme.palette.grey[400],
    position: 'absolute',
    left: 0,
    top: 0,
    opacity: '0.9',
  },
  squareAvatar: {
    borderRadius: 3,
  },
  primaryBadge: {
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    border: `1px solid ${theme.palette.common.white}`,
    boxShadow: `0 0 2px ${theme.palette.common.white}`,
    opacity: 1,
    transition: 'opacity 0.3s ease-out',
    '$selected &': {
      opacity: 0,
    },
  },
  secondaryBadge: {
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    border: `1px solid ${theme.palette.common.white}`,
    boxShadow: `0 0 2px ${theme.palette.common.white}`,
    opacity: 1,
    transition: 'opacity 0.3s ease-out',
    '$selected &': {
      opacity: 0,
    },
  },
  selected: {},
  iconButton: {
    padding: 0,
  },
}))

/**
 * Avatar component to be used across the admin platform for selectable lists of
 * users/groups/etc and in list views for icons.
 */
const Avatar = ({
  className,
  name,
  onClick,
  selected,
  color = 'light',
  variant = 'circle',
  buttonProps,
  primaryBadgeIcon,
  secondaryBadgeIcon,
  primaryBadgeProps: { classes: primaryBadgeClasses, ...primaryBadgeProps } = { classes: {} },
  secondaryBadgeProps: { classes: secondaryBadgeClasses, ...secondaryBadgeProps } = { classes: {} },
  disabled,
  ...otherProps
}) => {
  const classes = useStyles()
  // Overlay to show when Avatar is selected
  const checkOverlay = (
    <MUIAvatar
      className={cn(classes.avatarOverlay, {
        [classes.squareAvatar]: variant === 'square',
      })}
    >
      <CheckIcon fontSize="small" />
    </MUIAvatar>
  )

  const disabledOverlay = (
    <MUIAvatar
      className={cn(classes.disabled, {
        [classes.squareAvatar]: variant === 'square',
      })}
    >
      <CheckIcon fontSize="small" />
    </MUIAvatar>
  )

  const isLight = color === 'light'
  const isDefault = color === 'default'
  const textColor = stringToHslColor(name, isLight ? 30 : 80, isLight ? 30 : 94)
  const bgColor = fade(stringToHslColor(name, isLight ? 40 : 48, isLight ? 65 : 40), 0.3)
  const avatar = (
    <MUIAvatar
      className={cn(
        classes.muiAvatar,
        {
          [classes.squareAvatar]: variant === 'square',
        },
        className,
      )}
      alt={name || 'User Avatar'}
      style={isDefault ? null : {
        color: textColor,
        backgroundColor: bgColor,
      }}
      {...otherProps}
    >
      {getInitials(name)}
    </MUIAvatar>
  )

  // Compose the avatar w/ the overlay
  const avatarContainer = (
    <div className={classes.avatarContainer}>
      <Badge
        classes={{ ...primaryBadgeClasses, badge: cn(primaryBadgeClasses.badge, classes.primaryBadge) }}
        badgeContent={primaryBadgeIcon}
        invisible={!primaryBadgeIcon}
        overlap="circle"
        anchorOrigin={{
          horizontal: 'right',
          vertical: 'bottom',
        }}
        {...primaryBadgeProps}
      >
        <Badge
          classes={{ ...secondaryBadgeClasses, badge: cn(secondaryBadgeClasses.badge, classes.secondaryBadge) }}
          badgeContent={secondaryBadgeIcon}
          invisible={!secondaryBadgeIcon}
          overlap="circle"
          anchorOrigin={{
            horizontal: 'right',
            vertical: 'top',
          }}
          {...secondaryBadgeProps}
        >
          {avatar}
          {checkOverlay}
          {disabled && disabledOverlay}
        </Badge>
      </Badge>
    </div>
  )

  // Wrap in Fab if there is an onClick handler
  return onClick
    ? (
      <IconButton
        disableRipple
        className={cn(classes.iconButton, {
          [classes.selected]: selected,
        })}
        onClick={onClick}
        disabled={disabled}
        {...buttonProps}
      >
        {avatarContainer}
      </IconButton>
    )
    : (avatarContainer)
}

Avatar.propTypes = {
  name: PropTypes.string,
  onClick: PropTypes.func,
  selected: PropTypes.bool,
  src: PropTypes.string,
  buttonProps: PropTypes.object,
  primaryBadgeIcon: PropTypes.node,
  secondaryBadgeIcon: PropTypes.node,
  primaryBadgeProps: PropTypes.object,
  secondaryBadgeProps: PropTypes.object,
  color: PropTypes.oneOf(['light', 'dark', 'default']),
  variant: PropTypes.oneOf(['circle', 'square']),
  disabled: PropTypes.bool,
}

export default Avatar

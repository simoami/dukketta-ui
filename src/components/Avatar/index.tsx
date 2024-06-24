import React, { FC, ReactElement, ReactNode } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { makeStyles } from '@material-ui/core/styles'
import Badge, { BadgeProps } from '@material-ui/core/Badge'
import CheckIcon from '@material-ui/icons/Check'
import IconButton from '@material-ui/core/IconButton'
import MUIAvatar from '@material-ui/core/Avatar'
import { fade } from '@material-ui/core/styles/colorManipulator'
import { getInitials, stringToHslColor } from '@/core/helpers/common'
import { ButtonBaseProps, LinkBaseProps, Tooltip } from '@material-ui/core'

const useStyles = makeStyles((theme) => ({
  avatarContainer: {
    position: 'relative',
    display: 'inline-block',
  },
  muiAvatar: {
    fontSize: theme.typography.subtitle1.fontSize,
    fontWeight: theme.typography.fontWeightRegular,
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
  /* Styles applied to the root element if `variant="circle"`. */
  circle: {
    borderRadius: '50%',
  },
  /* Styles applied to the root element if `variant="circular"`. */
  circular: {
    borderRadius: '50%',
  },
  /* Styles applied to the root element if `variant="rounded"`. */
  rounded: {
    borderRadius: theme.shape.borderRadius,
  },
  /* Styles applied to the root element if `variant="square"`. */
  square: {
    borderRadius: 0,
  },
  disabled: {
    backgroundColor: theme.palette.grey[400],
    position: 'absolute',
    left: 0,
    top: 0,
    opacity: '0.9',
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
  small: {
    width: theme.spacing(3),
    height: theme.spacing(3),
    fontSize: '80%', // theme.typography.body2.fontSize,
    fontWeight: theme.typography.fontWeightMedium,
  },
  large: {
    width: theme.spacing(7),
    height: theme.spacing(7),
  },
}))

interface AvatarProps {
  className?: string
  name?: string
  onClick?: () => void
  selected?: boolean
  color?: 'default' | 'light' | 'dark'
  variant?: 'circle' | 'square' | 'rounded'
  size?: 'small' | 'medium' | 'large'
  src?: string
  buttonProps?: Omit<ButtonBaseProps, 'color'>
  primaryBadgeIcon?: ReactNode
  secondaryBadgeIcon?: ReactNode
  primaryBadgeProps?: BadgeProps & { classes: Record<string, any> }
  secondaryBadgeProps?: BadgeProps & { classes: Record<string, any> }
  disabled?: boolean
  alt?: string
}
/**
 * Avatar component to be used across the admin platform for selectable lists of
 * users/groups/etc and in list views for icons.
 */
const Avatar: FC<AvatarProps> = ({
  className,
  name,
  onClick,
  selected,
  color = 'light',
  variant = 'circle',
  size = 'medium',
  src,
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
    <MUIAvatar className={classes.avatarOverlay} variant={variant}>
      <CheckIcon fontSize="small" />
    </MUIAvatar>
  )

  const disabledOverlay = (
    <MUIAvatar className={classes.disabled} variant={variant}>
      <CheckIcon fontSize="small" />
    </MUIAvatar>
  )

  const isLight = color === 'light'
  const isDefault = color === 'default'
  const textColor = stringToHslColor(name, isLight ? 30 : 80, isLight ? 30 : 94)
  const bgColor = fade(stringToHslColor(name, isLight ? 40 : 38, isLight ? 86 : 50), 1)
  const avatar = (
    <MUIAvatar
      className={cn(classes.muiAvatar, {
        [classes.small]: size === 'small',
        [classes.large]: size === 'large',
      })}
      // alt={name || 'User Avatar'}
      src={src}
      style={
        isDefault
          ? undefined
          : {
              color: textColor,
              backgroundColor: bgColor,
            }
      }
      variant={variant}
    >
      {getInitials(name)}
    </MUIAvatar>
  )

  // Compose the avatar w/ the overlay
  const avatarContainer = (
    <div className={cn(className, classes.avatarContainer)} {...otherProps}>
      <Badge
        classes={{
          ...primaryBadgeClasses,
          badge: cn(primaryBadgeClasses.badge, classes.primaryBadge),
        }}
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
          classes={{
            ...secondaryBadgeClasses,
            badge: cn(secondaryBadgeClasses.badge, classes.secondaryBadge),
          }}
          badgeContent={secondaryBadgeIcon}
          invisible={!secondaryBadgeIcon}
          overlap="circle"
          anchorOrigin={{
            horizontal: 'right',
            vertical: 'top',
          }}
          {...secondaryBadgeProps}
        >
          <Tooltip title={name || ' '}>{avatar}</Tooltip>
          {checkOverlay}
          {disabled && disabledOverlay}
        </Badge>
      </Badge>
    </div>
  )

  // Wrap in Fab if there is an onClick handler
  return onClick ? (
    <IconButton
      disableRipple
      className={cn(classes.iconButton, classes[variant], {
        [classes.selected]: selected,
      })}
      onClick={onClick}
      disabled={disabled}
      {...buttonProps}
    >
      {avatarContainer}
    </IconButton>
  ) : (
    avatarContainer
  )
}

Avatar.propTypes = {
  name: PropTypes.string.isRequired,
  // onClick: PropTypes.func,
  selected: PropTypes.bool,
  src: PropTypes.string.isRequired,
  buttonProps: PropTypes.any,
  primaryBadgeIcon: PropTypes.element,
  secondaryBadgeIcon: PropTypes.element,
  primaryBadgeProps: PropTypes.any,
  secondaryBadgeProps: PropTypes.any,
  color: PropTypes.oneOf(['light', 'dark', 'default']),
  variant: PropTypes.oneOf(['circle', 'square', 'rounded']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  disabled: PropTypes.bool,
}

export default Avatar

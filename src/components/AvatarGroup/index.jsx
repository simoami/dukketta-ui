import * as React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { withStyles } from '@material-ui/core/styles'
import Avatar from '@/components/Avatar'
import { chainPropTypes } from '@material-ui/utils'

const SPACINGS = {
  small: -16,
  medium: null,
}

export const styles = (theme) => ({
  /* Styles applied to the root element. */
  root: {
    display: 'flex',
  },
  /* Styles applied to the avatar elements. */
  avatar: {
    border: `2px solid ${theme.palette.background.default}`,
    marginLeft: -6,
    '&:first-child': {
      marginLeft: 0,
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
})

const AvatarGroup = React.forwardRef(function AvatarGroup(props, ref) {
  const {
    children: childrenProp,
    classes,
    className,
    max = 5,
    spacing = 'medium',
    variant = 'circle',
    extrasProps,
    getExtraAvatar,
    ...other
  } = props
  const clampedMax = max < 2 ? 2 : max

  const children = React.Children.toArray(childrenProp).filter((child) => {
    return React.isValidElement(child)
  })

  const extraAvatars = children.length > clampedMax ? children.length - clampedMax + 1 : 0
  const marginLeft = spacing && SPACINGS[spacing] !== undefined ? SPACINGS[spacing] : -spacing
  const extraProps = {
    className: cn(classes.avatar, classes[variant]),
    style: {
      zIndex: 0,
      marginLeft,
    },
    variant,
    ...extrasProps,
  }

  return (
    <div className={cn(classes.root, className)} ref={ref} {...other}>
      {children.slice(0, children.length - extraAvatars).map((child, index) => {
        const { className, style, ...childProps } = child.props
        return React.cloneElement(child, {
          className: cn(className, classes[variant], classes.avatar),
          style: {
            zIndex: children.length - index,
            marginLeft: index === 0 ? undefined : marginLeft,
            ...style,
          },
          ...childProps,
        })
      })}
      {extraAvatars ? (
        getExtraAvatar ? (
          getExtraAvatar(extraProps, extraAvatars)
        ) : (
          <Avatar {...extraProps}>+{extraAvatars}</Avatar>
        )
      ) : null}
    </div>
  )
})

AvatarGroup.propTypes = {
  // ----------------------------- Warning --------------------------------
  // | These PropTypes are generated from the TypeScript type definitions |
  // |     To update them edit the d.ts file and run "yarn proptypes"     |
  // ----------------------------------------------------------------------
  /**
   * The avatars to stack.
   */
  children: PropTypes.node,
  /**
   * Override or extend the styles applied to the component.
   * See [CSS API](#css) below for more details.
   */
  classes: PropTypes.object,
  /**
   * @ignore
   */
  className: PropTypes.string,
  /**
   * Max avatars to show before +x.
   */
  max: chainPropTypes(PropTypes.number, (props) => {
    if (props.max < 2) {
      throw new Error(
        [
          'Material-UI: The prop `max` should be equal to 2 or above.',
          'A value below is clamped to 2.',
        ].join('\n'),
      )
    }
  }),
  /**
   * Spacing between avatars.
   */
  spacing: PropTypes.oneOfType([PropTypes.oneOf(['medium', 'small']), PropTypes.number]),
  variant: PropTypes.oneOf(['circle', 'circular', 'square', 'rounded']),
  extrasProps: PropTypes.object,
  getExtraAvatar: PropTypes.func,
}

export default withStyles(styles, { name: 'AvatarGroup' })(AvatarGroup)

import React from 'react'
import classNames from 'classnames'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import { getRTL } from '@/core/helpers/common'
import ShimmerElementsGroup from './components/ShimmerElementsGroup'

const styles = (theme) => {
  const transitionAnimationInterval = 200 /* ms */
  const neutralLight = theme.standards.colors.gray[400]
  const neutralLighter = theme.standards.colors.gray[200]

  const BACKGROUND_OFF_SCREEN_POSITION = '1000%'
  const isRTL = getRTL()

  return {
    root: {
      position: 'relative',
      height: 'auto',
      margin: '10px 0',
    },
    shimmerWrapper: {
      background: `${neutralLighter}
                    linear-gradient(
                      to right,
                      ${neutralLighter} 0%,
                      ${neutralLight} 50%,
                      ${neutralLighter} 100%)
                    0 0 / 90% 100%
                    no-repeat`,
      animationDuration: '2s',
      animationTimingFunction: 'ease-in-out',
      animationDirection: 'normal',
      animationIterationCount: 'infinite',
      animationName: isRTL ? 'shimmerAnimationRTL' : 'shimmerAnimation',
      transition: `opacity ${transitionAnimationInterval}ms`,
      '&.data-loaded': {
        opacity: 0,
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      },
    },
    dataWrapper: {
      position: 'absolute',
      top: '0',
      bottom: '0',
      left: '0',
      right: '0',
      opacity: '0',
      background: 'none',
      backgroundColor: 'transparent',
      border: 'none',
      transition: `opacity ${transitionAnimationInterval}ms`,
      '&.data-loaded': {
        opacity: 1,
        position: 'static',
      },
    },
    '@keyframes shimmerAnimation': {
      '0%': {
        backgroundPosition: `-${BACKGROUND_OFF_SCREEN_POSITION}`,
      },
      '100%': {
        backgroundPosition: BACKGROUND_OFF_SCREEN_POSITION,
      },
    },
    '@keyframes shimmerAnimationRTL': {
      '100%': {
        backgroundPosition: `-${BACKGROUND_OFF_SCREEN_POSITION}`,
      },
      '0%': {
        backgroundPosition: BACKGROUND_OFF_SCREEN_POSITION,
      },
    },
  }
}

const TRANSITION_ANIMATION_INTERVAL = 200 /* ms */

class Shimmer extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      contentLoaded: false,
    }
  }

  // eslint-disable-next-line camelcase
  UNSAFE_componentWillReceiveProps(nextProps) {
    const { isDataLoaded } = nextProps

    if (this._lastTimeoutId !== undefined) {
      clearTimeout(this._lastTimeoutId)
      this._lastTimeoutId = undefined
    }
    if (isDataLoaded) {
      this._lastTimeoutId = setTimeout(() => {
        this.setState({
          contentLoaded: isDataLoaded,
        })
        this._lastTimeoutId = undefined
      }, TRANSITION_ANIMATION_INTERVAL)
    } else {
      this.setState({
        contentLoaded: isDataLoaded,
      })
    }
  }

  render() {
    const {
      classes,
      shimmerElements,
      children,
      isDataLoaded,
      width,
      className,
      customElementsGroup,
      backgroundColor,
    } = this.props

    const { contentLoaded } = this.state

    const divProps = {} // getNativeProps(this.props, divProperties);

    return (
      <div {...divProps} className={classes.root}>
        {!contentLoaded && (
          <div
            className={classNames(classes.shimmerWrapper, {
              'data-loaded': isDataLoaded,
              className,
            })}
            style={{ width: width || '100%' }}
          >
            {customElementsGroup || (
              <ShimmerElementsGroup
                backgroundColor={backgroundColor}
                shimmerElements={shimmerElements}
              />
            )}
          </div>
        )}
        {children && (
          <div className={classNames(classes.dataWrapper, { 'data-loaded': isDataLoaded })}>
            {children}
          </div>
        )}
      </div>
    )
  }
}

const ShimmerElement = PropTypes.shape({
  type: PropTypes.oneOf(['line', 'gap', 'circle']).isRequired,
  height: PropTypes.number,
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  verticalAlign: PropTypes.oneOf(['top', 'center', 'bottom']),
})

Shimmer.propTypes = {
  classes: PropTypes.object.isRequired,
  className: PropTypes.string,
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  isDataLoaded: PropTypes.bool,
  shimmerElements: PropTypes.arrayOf(ShimmerElement),
  customElementsGroup: PropTypes.node,
  backgroundColor: PropTypes.string,
}

Shimmer.defaultProps = {
  width: '100%',
  isDataLoaded: false,
  backgroundColor: '#FFFFFF',
}

export default withStyles(styles)(Shimmer)

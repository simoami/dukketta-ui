import React from 'react'
import PropTypes from 'prop-types'
import SvgIcon from '@material-ui/core/SvgIcon'
import { makeStyles } from '@material-ui/core'

const useStyles = makeStyles({
  shine: {
    transform: 'translateX(-100%)',
    animation: '5s ease-in-out 0s infinite normal none running $shine',
  },
  '@keyframes shine': {
    '0%': { transform: 'translateX(-500%)' },
    '100%': { transform: 'translateX(500%)' },
  },
})
export default function PowerFeatures({ gradient, withShine, ...props }) {
  const classes = useStyles()
  return (
    <SvgIcon
      data-mui-test="PowerFeaturesIcon"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <linearGradient id="icon-power-features-gradient">
        <stop offset="0%" stopColor="#EA5BC2" />
        <stop offset="100%" stopColor="#6148CE" />
      </linearGradient>
      <linearGradient id="icon-power-features-shine" gradientTransform="rotate(35)">
        <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
        <stop offset="50%" stopColor="rgba(255, 255, 255, 1)" />
        <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
      </linearGradient>
      <mask id="icon-power-features-mask">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" color="white" fill="none" />
      </mask>
      {/* <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /> */}
      <rect fill={gradient ? 'url(#icon-power-features-gradient)' : 'currentColor'} mask="url(#icon-power-features-mask)" height="100%" width="100%" />
      {withShine
        ? (
          <g mask="url(#icon-power-features-mask)">
            <rect fill="url(#icon-power-features-shine" height="100%" width="100%" className={classes.shine} stroke="none" />
          </g>
        ) : null}
    </SvgIcon>
  )
}

PowerFeatures.propTypes = {
  gradient: PropTypes.bool,
  withShine: PropTypes.bool,
}

import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import MuiSlider from '@material-ui/core/Slider';
import Typography from '@material-ui/core/Typography';
import Tooltip from '@material-ui/core/Tooltip';

const Slider = withStyles(theme => ({
  root: {
    color: theme.palette.secondary.main, //'#52af77',
    height: 8
  },
  thumb: {
    height: 16,
    width: 16,
    backgroundColor: '#fff',
    border: '2px solid currentColor',
    marginTop: -6,
    marginLeft: -8,
    '&:focus,&:hover,&$active': {
      boxShadow: 'inherit'
    }
  },
  active: {},
  valueLabel: {
    left: 'calc(-50% - 4px)'
  },
  track: {
    height: 4,
    borderRadius: 3
  },
  rail: {
    height: 4,
    borderRadius: 3
  },
  mark: {
    // backgroundColor: '#bfbfbf',
    backgroundColor: 'white',
    height: 4,
    width: 1,
    marginTop: -0
  },
  markActive: {
    // backgroundColor: 'currentColor',
  }
}))(MuiSlider);

export default Slider;

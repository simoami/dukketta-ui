import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import cn from 'classnames';
import MuiSwitch from '@material-ui/core/Switch';
import Tooltip from '@material-ui/core/Tooltip';

const height = 20;

const styles = theme => ({
  root: {
    width: 24,
    height: height
  },
  switchBase: {
    width: 20,
    height: height,
    '&$checked': {
      color: theme.palette.common.white,
      '& + $bar': {
        backgroundColor: theme.palette.secondary.main
      }
    },
    transition: theme.transitions.create('transform', {
      duration: theme.transitions.duration.shortest,
      easing: theme.transitions.easing.sharp
    })
  },
  checked: {
    transform: 'translateX(8px)',
    '& + $bar': {
      opacity: 1,
      border: 'none'
    }
  },
  bar: {
    borderRadius: 13,
    width: 20,
    height: 12,
    marginTop: -6,
    marginLeft: -8,
    transition: theme.transitions.create(['background-color', 'border'])
  },
  icon: {
    width: 10,
    height: 10
  },
  iconChecked: {
    boxShadow: theme.shadows[1]
  }
});

const Switch = ({ classes, className, tooltip, ...props }) => {

  const tooltipComponent = (
    <MuiSwitch
      className={cn(classes.root, className)}
      classes={{
        switchBase: classes.switchBase,
        bar: classes.bar,
        icon: classes.icon,
        iconChecked: classes.iconChecked,
        checked: classes.checked
      }}
      disableRipple
      {...props}
    />
  );

  return tooltip ?
    (<Tooltip
      title={tooltip}
      enterDelay={500}
    >{tooltipComponent}</Tooltip>) :
    tooltipComponent;
};

Switch.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(Switch);

/**
 * PageNavigation
 */

import React                  from 'react';
import { FormattedMessage } from 'react-intl';

import Button                 from '@material-ui/core/Button';
import { NavLink }            from 'react-router-dom';
import { withStyles }         from '@material-ui/core/styles';
import { lighten }            from '@material-ui/core/styles/colorManipulator';
import classnames             from 'classnames';
/* component styles */

const styles = theme => ({
  root: {
    display: 'flex',
    alignItems: 'stretch'
  },
  button: {
    color: theme.palette.common.white,
    borderRadius: 0,
    '&:not(.active)': {
      opacity: 0.6,
      '& span': {
        borderBottomColor: 'transparent'
      }
    },
    '&:hover': {
      opacity: 1,
      backgroundColor: 'rgba(0,0,0,0.3)'
    }
  },
  label: {
    borderBottom: `2px solid ${theme.palette.secondary.main}`
  },
  active: {
    backgroundColor: lighten(theme.palette.background.default, 0.08)//'rgba(255, 255, 255, 0.12)',
  }
});

function PageNavigation({ className, classes, ...rest }) {

  return (
    <div className={classnames(classes.root, className)} {...rest}>
      <Button component={NavLink} to="/projects" classes={{root: classes.button, label: classes.label}}>
        <FormattedMessage id="navigation.projects" />
      </Button>
      <Button component={NavLink} to="/reports" classes={{root: classes.button, label: classes.label}}>
        <FormattedMessage id="navigation.reports" />
      </Button>
    </div>
  );
}

export default withStyles(styles)(PageNavigation);

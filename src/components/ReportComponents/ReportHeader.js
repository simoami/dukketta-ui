import React from 'react';
import PropTypes from 'prop-types';
import {withStyles} from '@material-ui/core/styles';

import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';

const styles = theme => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: theme.spacing.unit * 4
  },
  title: {
    fontWeight: theme.typography.fontWeightRegular,
    display: 'inline',
    verticalAlign: 'middle'
  },
  subtitle: {}
});

function ReportHeader({classes, title, subtitle}) {

  return (
    <div className={classes.root}>
      <Typography variant="title" className={classes.title}>{title}</Typography>
      <Typography variant="subheading" className={classes.subtitle}>{subtitle}</Typography>
      <Divider/>
    </div>
  );
}

ReportHeader.propTypes = {
  classes: PropTypes.object.isRequired,
  title: PropTypes.string,
  subtitle: PropTypes.string
};

export default withStyles(styles)(ReportHeader);

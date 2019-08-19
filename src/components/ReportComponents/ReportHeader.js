import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';

import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';

const styles = theme => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingTop: theme.spacing(3),
    paddingBottom: theme.spacing(2)
  },
  title: {},
  subtitle: {
    marginTop: theme.spacing(2),
    fontWeight: theme.typography.fontWeightRegular,
    textTransform: 'uppercase'
  },
  meta: {
    color: theme.palette.text.secondary
  },
  divider: {
    marginTop: theme.spacing(2),
    width: '15%',
    height: 2
  }
});

const alignment = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end'
};

function ReportHeader({ classes, title, subtitle, meta, noDivider, align }) {
  return (
    <div className={classes.root} style={{ alignItems: alignment[align] }}>
      {title && (
        <Typography className={classes.title} variant="h5">
          {title}
        </Typography>
      )}
      {subtitle && (
        <Typography className={classes.subtitle} variant="body1">
          {subtitle}
        </Typography>
      )}
      {meta && (
        <Typography className={classes.meta} variant="caption">
          {meta}
        </Typography>
      )}
      {noDivider !== true && align === 'center' && (
        <Divider className={classes.divider} />
      )}
    </div>
  );
}

ReportHeader.propTypes = {
  classes: PropTypes.object.isRequired,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  noDivider: PropTypes.bool,
  align: PropTypes.oneOf(['left', 'center', 'right'])
};

ReportHeader.defaultProps = {
  align: 'center',
  noDivider: false
};

export default withStyles(styles)(ReportHeader);

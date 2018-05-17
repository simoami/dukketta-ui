import React          from 'react';
import PropTypes      from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Typography     from '@material-ui/core/Typography';

const styles = theme => ({
  root: {
    display: 'flex',
    alignItems: 'center'
  },
  bullet: {
    width: theme.spacing.unit * 3,
    lineHeight: `${theme.spacing.unit * 3}px`,
    textAlign: 'center',
    borderRadius: '50%',
    fontWeight: theme.typography.fontWeightMedium,
    color: theme.palette.common.white,
    backgroundColor: theme.palette.primary.main,
    marginRight: theme.spacing.unit
  },
  content: {
  }
});

const BulletLabel = ({ number, variant, classes, children }) => {

  return <div className={classes.root}>
    <div className={classes.bullet}>{number}</div>
    <div className={classes.content}><Typography variant={variant}>{children}</Typography></div>
  </div>
};

BulletLabel.propTypes = {
  classes: PropTypes.object.isRequired,
  number: PropTypes.number.isRequired,
  variant: PropTypes.string
};

BulletLabel.defaultProps = {
  number: 1,
  variant: 'body1'
};

export default withStyles(styles)(BulletLabel);
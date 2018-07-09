import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

const styles = theme => ({
  root: {
    marginBottom: theme.spacing.unit * 3,
    backgroundColor: theme.palette.common.white,
    '&:last-child': {
      marginBottom: 0
    }
  }
});

function Group({ classes, children }) {

  return (
    <div className={classes.root}>
      {children}
    </div>
  );
}

Group.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ])
};


export default withStyles(styles)(Group);
import React from 'react';
import PropTypes from 'prop-types';
import CircularProgress         from '@material-ui/core/CircularProgress';
import { withStyles }           from '@material-ui/core/styles';

const styles = () => ({
  root: {
    position: 'fixed',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

const ComponentLoader = ({ isLoading, error, pastDelay, classes }) => {
  if (isLoading) {
    return pastDelay ? <CircularProgress color="primary" className={classes.root} /> : null;
  }
  if (error) {
    return (
      <div>Sorry, there was a problem loading the view.</div>
    );
  }
  return null;
};

ComponentLoader.propTypes = {
  isLoading: PropTypes.bool,
  error: PropTypes.any, // eslint-disable-line
  pastDelay: PropTypes.bool
};

export default withStyles(styles)(ComponentLoader);
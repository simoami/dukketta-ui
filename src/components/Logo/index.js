/**
 * Logo
 */

import React                    from 'react';
import { withStyles }           from '@material-ui/core/styles';
import { Link }                 from 'react-router-dom';
import logo                     from './logo-light.png';

/* component styles */
const styles = theme => ({
  root: {
    display: 'flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    '& a': {lineHeight: 0}
  },
  logo: {
    width: 100
  },
  gutters: theme.mixins.gutters()
});

function Logo({classes, ...props}) {
  return (
    <div className={`${classes.root} ${classes.gutters}`} {...props}>
      <Link to="/"><img className={classes.logo} src={logo} alt="DUKKETTA" /></Link>
    </div>
  );
}

export default withStyles(styles)(Logo);
// export default Logo;

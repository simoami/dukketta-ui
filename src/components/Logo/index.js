/**
 * Logo
 */

import React                    from 'react';
import { withStyles }           from 'material-ui/styles';
import { Link }                 from 'react-router-dom';
import logo                     from './logo.png';

/* component styles */
import { styles } from './styles.scss';

function Logo(props) {
  return (
    <div className={styles} {...props}>
      <Link to="/"><img src={logo} alt="DUKKETTA" /></Link>
    </div>
  );
}

export default withStyles(styles)(Logo);
// export default Logo;

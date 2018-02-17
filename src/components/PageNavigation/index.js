/**
 * AppBar
 */

import React                  from 'react';

import Button                 from 'material-ui/Button';
import { NavLink }            from 'react-router-dom';
import { withStyles }         from 'material-ui/styles';
import { lighten }            from 'material-ui/styles/colorManipulator';

/* component styles */
import { styles }             from './styles.scss';

let styles1 = theme => ({
  active: {
    backgroundColor: lighten(theme.palette.background.default, 0.08)//'rgba(255, 255, 255, 0.12)',
  }
});


class PageNavigation extends React.Component {

  render() {

    const { className, style } = this.props;

    return (
      <div className={[className, styles].join(' ')} style={style}>
        <Button component={NavLink} to="/projects">
          Projects
        </Button>
        <Button component={NavLink} to="/reports">
          Reports
        </Button>
      </div>
    );
  }
}

export default withStyles(styles1)(PageNavigation);

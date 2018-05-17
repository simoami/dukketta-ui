import React                from 'react';
import PropTypes            from 'prop-types';
import { withStyles }       from '@material-ui/core/styles';

/* component styles */
const styles = theme => ({
  root: {
    flexGrow: 1,
    backgroundColor: theme.palette.background.default,
    minWidth: 0, // So the Typography noWrap works
    height: '100vh',
    overflow: 'auto'
  },
  gutters: theme.mixins.gutters(),
  toolbar: {
    minHeight: theme.mixins.toolbar.minHeight
  }
});


const Content = ({children, classes, ...props}) => {

  return (
    <main className={classes.root} {...props}>
      <div className={classes.toolbar} />
      {children}
    </main>
  );
};

Content.propTypes = {
  classes: PropTypes.object.isRequired
};

Content.defaultProps = {};

export default withStyles(styles)(Content);
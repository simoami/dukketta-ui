import React                from 'react';
import MuiDrawer            from '@material-ui/core/Drawer';
import PropTypes            from 'prop-types';
import { withStyles }       from '@material-ui/core/styles';

/* component styles */
const styles = theme => ({
  drawerPaper: {
    backgroundColor: theme.standards.colors.gray[300],
    position: 'relative',
    // padding: '0 15px',
    boxSizing: 'border-box'
  },
  drawerPaperAnchor: {
    borderRight: 0
  },
  drawerSections: {
    '& > .drawer-section:first-child': {
      paddingTop: 14,
      paddingBottom: 14
    },
    '& > .drawer-section:not(first-child)': {
      paddingTop: 8,
      paddingBottom: 8
    },
    '& > .drawer-section:not(:last-child)': {
      borderBottom: `1px solid ${theme.palette.divider}`
    }
  },
  gutters: {
    paddingLeft: theme.spacing.unit * 3,
    paddingRight: theme.spacing.unit * 3
  },
  toolbar: {
    minHeight: theme.mixins.toolbar.minHeight
  }
});

const DrawerSectionPresentation = ({ classes, disableGutters, children, ...props }) => {
  const classNames = ['drawer-section'];
  if (!disableGutters) {
    classNames.push(classes.gutters);
  }
  return (
    <section className={classNames.join(' ')} {...props}>
      {children}
    </section>
  );
};
DrawerSectionPresentation.propTypes = {
  /**
   * If `true`, disables gutter padding.
   */
  disableGutters: PropTypes.bool
};

DrawerSectionPresentation.defaultProps = {
  disableGutters: false
};

const Drawer = ({children, classes, ...props}) => {

  return (
    <MuiDrawer
      variant="permanent"
      classes={{
        paper: classes.drawerPaper,
        paperAnchorDockedLeft: classes.drawerPaperAnchor
      }}
      {...props}
    >
      <div className={classes.toolbar} />
      <div className={classes.drawerSections}>
        {children}
      </div>
    </MuiDrawer>
  );
};

Drawer.propTypes = {
  classes: PropTypes.object.isRequired
};

Drawer.defaultProps = {
  width: 240
};

const DrawerSection = withStyles(styles, { name: 'DrawerSection'})(DrawerSectionPresentation);
export { DrawerSection };
export default withStyles(styles, { name: 'Drawer'})(Drawer);
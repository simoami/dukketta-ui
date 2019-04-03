import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';
import SectionRow             from './SectionRow';
const styles = theme => ({
  root: {
    marginBottom: theme.spacing.unit * 3,
    backgroundColor: theme.palette.common.white,
    '&:last-child': {
      marginBottom: 0
    }
  }
});

function Group({ classes, children, title, description, titleWidth, margin, data, collapsible, collapsed }) {

  return (
    <div className={classes.root}>
      { title &&
        <SectionRow
          title={title}
          description={description}
          titleWidth={titleWidth}
          margin={margin}
          data={data}
          collapsible={collapsible}
          collapsed={collapsed}>
          {children}
        </SectionRow>
      }
      { !title && children}
    </div>
  );
}

Group.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  title: PropTypes.string,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  data: PropTypes.arrayOf(PropTypes.number),
  margin: PropTypes.bool,
  collapsible: PropTypes.bool,
  collapsed: PropTypes.bool
};

Group.defaultProps = {
  titleWidth: 200,
  margin: false,
  data: []
};


export default withStyles(styles)(Group);
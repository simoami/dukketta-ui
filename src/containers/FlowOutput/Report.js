import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

// Components
import ReportRow from './ReportRow';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
    backgroundColor: theme.palette.common.white
    // maxWidth: 700,
  })
});

function Report({ classes }) {

  return (
    <div className={classes.root}>
      <ReportRow></ReportRow>
    </div>
  );
}

Report.propTypes = {
  classes: PropTypes.object.isRequired
};


export default withStyles(styles)(Report);
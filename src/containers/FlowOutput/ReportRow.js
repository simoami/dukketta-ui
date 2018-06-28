import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
    backgroundColor: theme.palette.common.white
    // maxWidth: 700,
  })
});

function ReportRow({ classes }) {

  return (
    <div className={classes.root}>
      Row data
    </div>
  );
}

ReportRow.propTypes = {
  classes: PropTypes.object.isRequired
};


export default withStyles(styles)(ReportRow);
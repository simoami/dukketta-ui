import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

// Components
import Grid                   from '@material-ui/core/Grid';


const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
    maxWidth: 700
  })
});

class FlowOutput extends React.PureComponent {

  render() {

    const { classes } = this.props;

    return (
      <div className={classes.root}>
        <Grid container>
          <Grid item xs>
            Output goes here
          </Grid>
        </Grid>
      </div>
    );
  }
}

FlowOutput.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(FlowOutput);


import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

// Components
import Grid                   from '@material-ui/core/Grid';
import Tabs                   from '@material-ui/core/Tabs';
import Tab                    from '@material-ui/core/Tab';
import Typography             from '@material-ui/core/Typography';

function TabContainer({ children }) {
  return (
    <Typography component="div" style={{ padding: 8 * 3 }}>
      {children}
    </Typography>
  );
}

TabContainer.propTypes = {
  children: PropTypes.node.isRequired
};

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2
    // maxWidth: 700,
  })
});

class FlowOutput extends React.PureComponent {

  state = {
    value: 0
  };

  handleChange = (event, value) => {
    this.setState({ value });
  };

  render() {

    const { classes } = this.props;
    const { value } = this.state;

    return (
      <div className={classes.root}>
        <Grid container>
          <Grid item xs>
            <Tabs
              value={this.state.value}
              onChange={this.handleChange}
              indicatorColor="primary"
              textColor="primary"
              centered
            >
              <Tab label="Profit & Loss" />
              <Tab label="Statement of Cash Flow" />
              <Tab label="Balance Sheet" />
            </Tabs>

            {value === 0 && <TabContainer>P&L Details...</TabContainer>}
            {value === 1 && <TabContainer>Statement of Cash Flow Details</TabContainer>}
            {value === 2 && <TabContainer>Balance Sheet Details</TabContainer>}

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


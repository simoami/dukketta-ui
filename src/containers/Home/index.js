import React, { Component } from 'react';
import Snackbar             from 'material-ui/Snackbar';
import PropTypes from 'prop-types';
import { withStyles } from 'material-ui/styles';

/* component styles */
import { styles } from './styles.scss';

import Header     from 'containers/Header';

const styles1 = theme => ({
  snackbar: {
    margin: 50 + theme.spacing.unit
  },
  snackbarContent: {
    background: '#00a2d3'
  }
});

class Home extends Component {
  constructor(props) {
    super(props);
  }

  state = {
    open: true
  };

  handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    this.setState({ open: false });
  };


  render() {
    const { classes } = this.props;
    return (
      <div className={['container', styles].join(' ')}>
        <Header />
        <Snackbar
          message="Test"
          open={this.state.open}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          autoHideDuration={6000} onClose={this.handleSnackbarClose}
          SnackbarContentProps={{ className: classes.snackbarContent }}
          className={classes.snackbar}
        />

        <h1>Home</h1>
      </div>
    );
  }
}

Home.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles1)(Home);

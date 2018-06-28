import React                  from 'react';
import { inject }             from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';

// Components
import Header     from 'containers/Header';

const styles = theme => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex'
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1
  }
});

@inject('viewStore')
class Reports extends React.Component {

  componentDidMount() {

    this.props.viewStore.hideLoadingMask();
  }

  render() {

    const { classes }  = this.props;

    <Header position="absolute" className={classes.appBar} />

    return (
      <div className={classes.root}>
        <Header position="absolute" className={classes.appBar} noDrawer />
        <h1>Reports</h1>
      </div>
    );
  }
}

export default withStyles(styles)(Reports);

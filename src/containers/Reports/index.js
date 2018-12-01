import React                  from 'react';
import {inject, observer} from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';
import { Route }            from 'react-router-dom';

// Components
import Header                 from 'containers/Header';
import ReportList             from './components/ReportList';
import ReportOverview         from './components/ReportOverview';

const styles = theme => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box'
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1
  }
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore
});

@inject(mapStateToProps) @observer
class Reports extends React.Component {

  componentDidMount() {

    this.props.viewStore.hideLoadingMask();
  }

  render() {

    const { classes, match }  = this.props;

    return (
      <div className={classes.root}>
        <Header position="absolute" className={classes.appBar} noDrawer />

        <Route exact path={`${match.path}`} component={ReportList}/>
        <Route path={`${match.path}/project/:projectId`} component={ReportOverview}/>
      </div>
    );
  }
}

export default withStyles(styles)(Reports);

import React, { useEffect } from 'react';
import { inject } from 'mobx-react';
import { withStyles } from '@material-ui/core/styles';
import { withRouter } from 'react-router-dom';

import Header from 'containers/Header';
import Content from 'components/Content';
import { compose } from 'recompose';
import ErrorBoundary from 'components/ErrorBoundary';

const styles = theme => ({
  root: {
    flexGrow: 1,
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
  },
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingRight: theme.spacing(2)
  },
  content: {
    position: 'relative',
    top: '30%',
    textAlign: 'center'
  },
  title: {
    marginBottom: theme.spacing(3)
  },
  icon: {
    width: 128,
    height: 128,
    marginBottom: theme.spacing(3)
  }
});

const NotFound = ({ classes, viewStore }) => {
  useEffect(() => {
    viewStore.hideLoadingMask();
  }, []);

  return (
    <div className={classes.root}>
      <Header position="absolute" className={classes.appBar} noDrawer />

      <Content>
        <ErrorBoundary errorPage="404" />
        {/* <div className={classes.content}>
          <EmptyIcon className={classes.icon} />
          <h1 className={classes.title}>404 - Page Not Found</h1>
          <h3>
            No match for <code>{location.pathname}</code>
          </h3>
        </div> */}
      </Content>
    </div>
  );
};
export default compose(
  inject('viewStore'),
  withStyles(styles),
  withRouter
)(NotFound);

import React, { Component } from 'react';
import { inject, observer } from 'mobx-react';
import { withStyles } from '@material-ui/core/styles';

import Header from 'containers/Header';
import Content from 'components/Content';
import EmptyIcon from 'components/SvgIcons/Empty';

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

@inject('viewStore')
@observer
class NotFound extends Component {
  componentDidMount() {
    this.props.viewStore.hideLoadingMask();
  }

  render() {
    let { classes, location } = this.props;
    return (
      <div className={classes.root}>
        <Header position="absolute" className={classes.appBar} noDrawer />

        <Content>
          <div className={classes.content}>
            <EmptyIcon className={classes.icon} />
            <h1 className={classes.title}>404 - Page Not Found</h1>
            <h3>
              No match for <code>{location.pathname}</code>
            </h3>
          </div>
        </Content>
      </div>
    );
  }
}

export default withStyles(styles)(NotFound);

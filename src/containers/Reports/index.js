import React                  from 'react';
import { inject }             from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';

// Components
import Header                 from 'containers/Header';
import EmptyState             from 'components/EmptyState';
import Toolbar                from '@material-ui/core/Toolbar';
import NavigateNextIcon       from '@material-ui/icons/NavigateNext';
import ReportIcon             from '@material-ui/icons/Equalizer';
import Content                from 'components/Content';
import Breadcrumb, { BreadcrumbItem } from 'components/Breadcrumb';
import ReportImage            from 'components/SvgIcons/Report';

const styles = theme => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex'
  },
  leftIcon: {
    marginRight: theme.spacing.unit * 2
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1
  },
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25
  }),
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingLeft: theme.spacing.unit * 2,
    paddingRight: theme.spacing.unit * 2
  }
});

@inject('viewStore')
class Reports extends React.Component {

  componentDidMount() {

    this.props.viewStore.hideLoadingMask();
  }

  render() {

    const { classes }  = this.props;

    const emptyStateProps = {
      header: 'No reports to display yet',
      description: 'Before we can display any reports, ' +
        'you will need to create a new project and build your financial model.',
      image: <ReportImage />,
      imageWidth: 80,
      imageHeight: 80
    };

    <Header position="absolute" className={classes.appBar} />

    return (
      <div className={classes.root}>
        <Header position="absolute" className={classes.appBar} noDrawer />

        <Content topToolbar={(
          <Toolbar className={classes.toolbar}>
            <Breadcrumb style={{ flex: 1 }} separator={NavigateNextIcon}>
              <BreadcrumbItem icon={<ReportIcon/>} label="Reports" active />
            </Breadcrumb>
          </Toolbar>
        )}>
          <div className={classes.content}>
            <EmptyState {...emptyStateProps} />
          </div>
        </Content>
      </div>
    );
  }
}

export default withStyles(styles)(Reports);

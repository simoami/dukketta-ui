import Toolbar from '@material-ui/core/Toolbar/Toolbar';
import React, { useEffect } from 'react';
import { Route, Redirect } from 'react-router';
import { inject, Observer } from 'mobx-react';

import { makeStyles } from '@material-ui/styles';
import CircularProgress from '@material-ui/core/CircularProgress';
import DashboardIcon from '@material-ui/icons/Dashboard';
import NavigateNextIcon from '@material-ui/icons/NavigateNext';

import Header from 'containers/Header';
import Breadcrumb, { BreadcrumbItem } from 'components/Breadcrumb';
import RoutedTabs from 'components/RoutedTabs';
import Content from 'components/Content';
import DashboardContainer from './components/DashboardContainer';

const useStyles = makeStyles(theme => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box'
  },
  loading: {
    position: 'absolute',
    top: '45%',
    left: 'calc(50% - 12px)'
  },
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2)
  },
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25
  })
}));

const Dashboard = ({
  hideLoadingMask,
  getAllDashboards,
  dashboards,
  loading,
  match,
  defaultDashboardId,
  setActiveDashboard
}) => {
  useEffect(() => {
    hideLoadingMask();
    getAllDashboards();
  }, []);

  const classes = useStyles();

  const header = (
    <Header position="absolute" className={classes.appBar} noDrawer />
  );

  const loadingSpinner = loading && (
    <CircularProgress color="inherit" size={24} className={classes.loading} />
  );

  const dashboardTabs = (
    <RoutedTabs
      tabs={dashboards.map(dashboard => ({
        label: dashboard.title,
        path: `${match.path}/${dashboard.id}`
      }))}
    />
  );

  const routes = dashboards.length > 0 && (
    <>
      <Route
        path={match.path}
        exact
        render={() => {
          return <Redirect to={`${match.path}/${defaultDashboardId}`} />;
        }}
      />
      <Route
        path={`${match.path}/:id`}
        exact
        render={props => {
          const id = +props.match.params.id;
          setActiveDashboard(id);
          const widgets = dashboards.find(d => d.id === id).widgets;
          return <DashboardContainer widgets={widgets} />;
        }}
      />
    </>
  );

  return (
    <Observer
      render={() => {
        return (
          <div className={classes.root}>
            {header}
            {loadingSpinner}
            <Content
              topToolbar={
                <Toolbar className={classes.toolbar}>
                  <Breadcrumb style={{ flex: 1 }} separator={NavigateNextIcon}>
                    <BreadcrumbItem
                      icon={<DashboardIcon />}
                      label="Dashboard"
                      active
                    />
                  </Breadcrumb>
                  {dashboardTabs}
                </Toolbar>
              }
            >
              <div className={classes.content}>{routes}</div>
            </Content>
          </div>
        );
      }}
    />
  );
};

const mapStateToProps = stores => ({
  getAllDashboards: stores.dashboardStore.getAll,
  dashboards: stores.dashboardStore.dashboards,
  activeDashboard: stores.dashboardStore.activeDashboard,
  setActiveDashboard: stores.dashboardStore.setActiveDashboard,
  defaultDashboardId: stores.dashboardStore.defaultDashboardId,
  loading: stores.dashboardStore.loading,
  hideLoadingMask: stores.viewStore.hideLoadingMask
});

export default inject(mapStateToProps)(Dashboard);

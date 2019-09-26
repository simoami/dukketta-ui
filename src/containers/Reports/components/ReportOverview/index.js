import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Link, Route } from 'react-router-dom';
import { makeStyles } from '@material-ui/styles';
import { compose } from 'recompose';
import { inject, Observer } from 'mobx-react';
import Toolbar from '@material-ui/core/Toolbar';
import ReportIcon from '@material-ui/icons/Equalizer';
import NavigateNextIcon from '@material-ui/icons/NavigateNext';
import BusinessIcon from '@material-ui/icons/Business';
import Content from 'components/Content';
import Breadcrumb, { BreadcrumbItem } from 'components/Breadcrumb';
import ErrorBoundary from 'components/ErrorBoundary';
import ReportWrapper from '../ReportWrapper';
import ReportOverviewHeader from './ReportOverviewHeader';
import ReportOverviewList from './ReportOverviewList';

const useStyles = makeStyles(theme => ({
  content: theme.mixins.gutters({
    paddingTop: 10,
    paddingBottom: 25
  }),
  overviewHeader: {
    marginTop: 15
  },
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2)
  }
}));

const ReportOverview = ({ match, project, viewStore, getProjectById }) => {
  const classes = useStyles();
  const [error, setError] = useState(null);

  const {
    params: { projectId }
  } = match;

  useEffect(() => {
    viewStore.hideLoadingMask();
  }, []);
  useEffect(() => {
    loadData(projectId);
  }, [projectId]);

  const loadData = async id => {
    try {
      await getProjectById(id);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <Observer>
      {() => (
        <Content
          topToolbar={
            !error ? (
              <Toolbar className={classes.toolbar}>
                <Breadcrumb style={{ flex: 1 }} separator={NavigateNextIcon}>
                  <BreadcrumbItem
                    icon={<ReportIcon />}
                    label="Reports"
                    component={Link}
                    to="/reports"
                  />
                  <BreadcrumbItem
                    icon={<BusinessIcon />}
                    label={project ? project.name : ''}
                    active
                  />
                </Breadcrumb>
              </Toolbar>
            ) : null
          }
        >
          <ErrorBoundary error={error}>
            <div className={classes.content}>
              <Route
                exact
                path={`${match.path}`}
                render={() => (
                  <div className={classes.overviewHeader}>
                    <ReportOverviewHeader />
                    <ReportOverviewList parentUrl={match.url} />
                  </div>
                )}
              />
              <Route
                path={`${match.path}/report/:reportType`}
                component={ReportWrapper}
              />
            </div>
          </ErrorBoundary>
        </Content>
      )}
    </Observer>
  );
};

ReportOverview.propTypes = {
  project: PropTypes.object,
  viewStore: PropTypes.object.isRequired,
  getProjectById: PropTypes.func.isRequired
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  getProjectById: stores.projectStore.getById,
  project: stores.projectStore.item
});

export default compose(inject(mapStateToProps))(ReportOverview);

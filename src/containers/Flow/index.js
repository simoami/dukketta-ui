import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { inject, Observer } from 'mobx-react';
import { makeStyles } from '@material-ui/styles';
import { Route } from 'react-router-dom';
import { compose } from 'recompose';

// Components
import Loadable from 'react-loadable';
import Divider from '@material-ui/core/Divider';
import CircularProgress from '@material-ui/core/CircularProgress';
import Header from 'containers/Header';
import FlowContainer from 'containers/Flow/FlowContainer';
import FlowHeader from 'containers/Flow/components/FlowHeader';
import FlowTabs from 'containers/Flow/components/FlowTabs';
import Content from 'components/Content';
import ComponentLoader from 'components/ComponentLoader';
import ProjectSidebar from 'components/ProjectSidebar';
import ErrorBoundary from 'components/ErrorBoundary';
import CreateFlowGroupDialog from 'components/Dialogs/CreateFlowGroupDialog';
import DuplicateFlowDialog from 'components/Dialogs/DuplicateFlowDialog';
import RenameEntityDialog from 'components/Dialogs/RenameEntityDialog';
import RenameFlowGroupDialog from 'components/Dialogs/RenameFlowGroupDialog';
import RenameFlowDialog from 'components/Dialogs/RenameFlowDialog';
import DeleteEntityDialog from 'components/Dialogs/DeleteEntityDialog';
import DeleteFlowGroupDialog from 'components/Dialogs/DeleteFlowGroupDialog';
import DeleteFlowDialog from 'components/Dialogs/DeleteFlowDialog';

const FlowProperties = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "flow-properties" */ 'containers/FlowProperties'
    ),
  loading: ComponentLoader
});

const FlowAssumptions = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "flow-assumptions" */ 'containers/FlowAssumptions'
    ),
  loading: ComponentLoader
});

const FlowOutput = Loadable({
  loader: () =>
    import(/* webpackChunkName: "flow-output" */ 'containers/FlowOutput'),
  loading: ComponentLoader
});

const FlowModal = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "flow-modal" */ 'containers/FlowModal/FlowModal'
    ),
  loading: () => null
});

const EntityModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "entity-modal" */ 'containers/EntityModal'),
  loading: () => null
});

const useStyles = makeStyles(theme => ({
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
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  },
  //divider: theme.mixins.gutters(),
  empty: {
    marginTop: '16vh'
  },
  addButtonIcon: {
    marginRight: theme.spacing(1 / 2),
    marginTop: -theme.spacing(1),
    marginBottom: -theme.spacing(1)
  },
  leftIcon: {
    marginRight: theme.spacing(2)
  }
}));

const Flow = ({
  flowId,
  flow,
  busy,
  match,
  viewStore,
  selectedItem,
  getFlowById,
  findEntities,
  getProjectById
}) => {
  const classes = useStyles();
  const [error, setError] = useState(null);

  useEffect(() => {
    viewStore.hideLoadingMask();
  }, []);

  useEffect(() => {
    loadData(flowId);
  }, [flowId]);

  const loadData = async id => {
    try {
      const item = await getFlowById(id);
      if (
        !flow ||
        flow.group.entity.projectId !== item.group.entity.projectId
      ) {
        getProjectById(item.group.entity.projectId);
        findEntities(item.group.entity.projectId);
      }
    } catch (err) {
      setError(err);
    }
  };

  const entityId = flow && flow.group && flow.group.entityId;
  const projectId =
    flow && flow.group && flow.group.entity && flow.group.entity.projectId;

  return (
    <Observer>
      {() => (
        <div className={classes.root}>
          <Header
            position="absolute"
            className={classes.appBar}
            noDrawer={Boolean(error)}
            sidebar={
              <ProjectSidebar
                basePath={match.url}
                entityId={entityId}
                projectId={projectId}
              />
            }
          />

          <Content>
            <ErrorBoundary error={error}>
              <Route
                path="/flows/:flowId"
                render={props => (
                  <FlowContainer
                    parentUrl={`/entities/${entityId}`}
                    flowId={props.match.params.flowId}
                    {...props}
                  >
                    <FlowHeader {...props} />
                    <FlowTabs {...props} />
                    <Divider />
                    <ErrorBoundary>
                      <Route
                        exact
                        path={`${props.match.path}`}
                        render={props => (
                          <FlowAssumptions
                            flowId={props.match.params.flowId}
                            {...props}
                          />
                        )}
                      />
                      <Route
                        path={`${props.match.path}/output`}
                        render={props => (
                          <FlowOutput
                            flowId={props.match.params.flowId}
                            {...props}
                          />
                        )}
                      />
                      <Route
                        path={`${props.match.path}/settings`}
                        render={props => (
                          <FlowProperties
                            flowId={props.match.params.flowId}
                            {...props}
                          />
                        )}
                      />
                    </ErrorBoundary>
                  </FlowContainer>
                )}
              />
            </ErrorBoundary>
          </Content>

          {busy && <CircularProgress className={classes.buttonProgress} />}

          <CreateFlowGroupDialog entityId={entityId} />
          <DuplicateFlowDialog flowId={selectedItem && selectedItem.id} />
          <RenameEntityDialog
            fieldValue={viewStore.selectedName}
            id={selectedItem && selectedItem.id}
          />

          <RenameFlowGroupDialog
            fieldValue={viewStore.selectedName}
            id={selectedItem && selectedItem.id}
          />
          <RenameFlowDialog
            fieldValue={viewStore.selectedName}
            id={selectedItem && selectedItem.id}
          />
          <DeleteEntityDialog item={selectedItem} />
          <DeleteFlowGroupDialog item={selectedItem} />
          <DeleteFlowDialog item={selectedItem} />

          <EntityModal
            key={`entity-modal-${selectedItem && selectedItem.id}`}
            fullWidth
            entity={selectedItem}
            projectId={projectId}
          />

          <FlowModal
            key={`flow-modal-${selectedItem && selectedItem.id}`}
            fullWidth
            groupId={selectedItem && selectedItem.id}
          />
        </div>
      )}
    </Observer>
  );
};

Flow.propTypes = {
  flowId: PropTypes.string
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  getFlowById: stores.flowStore.getById,
  findEntities: stores.entityStore.getAllByProjectId,
  getProjectById: stores.projectStore.getById,
  busy: stores.entityStore.busy,
  flow: stores.flowStore.item,
  selectedItem: stores.viewStore.selected
});

export default compose(inject(mapStateToProps))(Flow);

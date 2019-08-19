import React from 'react';
import PropTypes from 'prop-types';
import { inject, observer } from 'mobx-react';
import { withStyles } from '@material-ui/core/styles';
import { Route } from 'react-router-dom';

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
});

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

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  getFlowById: stores.flowStore.getById,
  findEntities: stores.entityStore.getAllByProjectId,
  getProjectById: stores.projectStore.getById,
  loading: stores.entityStore.loading,
  flow: stores.flowStore.item,
  selectedItem: stores.viewStore.selected
});

@inject(mapStateToProps)
@observer
class Flow extends React.Component {
  componentDidMount() {
    this.loadData(this.props.flowId);
    this.props.viewStore.hideLoadingMask();
  }

  componentDidUpdate(prevProps) {
    if (this.props.flowId !== prevProps.flowId) {
      this.loadData(this.props.flowId);
    }
  }

  loadData = id => {
    const { getFlowById, findEntities, getProjectById, flow } = this.props;
    getFlowById(id).then(item => {
      if (!flow || flow.projectId !== item.projectId) {
        getProjectById(item.projectId);
        findEntities(item.projectId);
      }
    });
  };

  render() {
    const {
      classes,
      flow,
      loading,
      match,
      viewStore,
      selectedItem
    } = this.props;

    const { projectId, entityId } = flow || {};

    return (
      <div className={classes.root}>
        <Header
          position="absolute"
          className={classes.appBar}
          sidebar={
            <ProjectSidebar
              basePath={match.url}
              entityId={entityId}
              projectId={projectId}
            />
          }
        />

        <Content>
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
        </Content>

        {loading && <CircularProgress className={classes.buttonProgress} />}

        <CreateFlowGroupDialog
          projectId={flow && flow.projectId}
          entityId={flow && flow.entityId}
        />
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
          projectId={projectId}
          entityId={entityId}
          groupId={selectedItem && selectedItem.id}
        />
      </div>
    );
  }
}

Flow.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string
};

export default withStyles(styles)(Flow);

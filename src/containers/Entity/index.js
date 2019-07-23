import React from 'react';
import PropTypes from 'prop-types';
import { inject, observer } from 'mobx-react';
import { withStyles } from '@material-ui/core/styles';
import { Route } from 'react-router-dom';

// Components
import Loadable from 'react-loadable';
import Button from '@material-ui/core/Button';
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
import EmptyState from 'components/EmptyState';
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
    paddingRight: theme.spacing.unit * 2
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
    marginRight: theme.spacing.unit / 2,
    marginTop: -theme.spacing.unit,
    marginBottom: -theme.spacing.unit
  },
  leftIcon: {
    marginRight: theme.spacing.unit * 2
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
  getEntityById: stores.entityStore.getById,
  findEntities: stores.entityStore.getAllByProjectId,
  getProjectById: stores.projectStore.getById,
  flowStore: stores.flowStore,
  loading: stores.entityStore.loading,
  entity: stores.entityStore.item,
  selectedItem: stores.viewStore.selected
});

@inject(mapStateToProps)
@observer
class Entity extends React.Component {
  componentDidMount() {
    this.loadData(this.props.entityId);
    this.props.viewStore.hideLoadingMask();
  }

  componentDidUpdate(prevProps) {
    if (this.props.entityId !== prevProps.entityId) {
      this.loadData(this.props.entityId);
    }
  }

  loadData = id => {
    const { getEntityById, findEntities, getProjectById } = this.props;
    getEntityById(id).then(item => {
      findEntities(item.projectId);
      getProjectById(item.projectId);
    });
  };

  onAddFlow = () => {
    this.props.viewStore.setSelected(null); // prevent previously selected group from being used here.
    this.props.viewStore.toggleCreateFlowDialog();
  };

  render() {
    const {
      classes,
      entityId,
      entity,
      loading,
      match,
      viewStore,
      selectedItem
    } = this.props;

    const projectId = entity && entity.projectId;

    const primaryAction = (
      <Button variant="outlined" color="primary" onClick={this.onAddFlow}>
        Add a Flow
      </Button>
    );

    const emptyStateProps = {
      description:
        'Nothing to show. Select a flow from the left pane or add a new one.',
      primaryAction
    };

    return (
      <div className={classes.root}>
        <Header
          position="absolute"
          className={classes.appBar}
          sidebar={<ProjectSidebar entityId={entityId} projectId={projectId} />}
        />

        <Content>
          <Route
            exact
            path={match.path}
            render={() => (
              <div>
                <br />
                <br />
                <br />
                <EmptyState {...emptyStateProps} />
              </div>
            )}
          />

          <Route
            path={`${match.path}/flows/:flowId`}
            render={props => {
              console.log('Props', props);
              return (
                <ErrorBoundary>
                  <FlowContainer
                    parentUrl={match.url}
                    flowId={props.match.params.flowId}
                    {...props}
                  >
                    <FlowHeader {...props} />
                    <FlowTabs {...props} />
                    <Divider />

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
                  </FlowContainer>
                </ErrorBoundary>
              );
            }}
          />
        </Content>

        {loading && <CircularProgress className={classes.buttonProgress} />}

        <CreateFlowGroupDialog
          projectId={entity && entity.projectId}
          entityId={entity && entity.id}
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

Entity.propTypes = {
  classes: PropTypes.object.isRequired,
  entityId: PropTypes.string
};

export default withStyles(styles)(Entity);

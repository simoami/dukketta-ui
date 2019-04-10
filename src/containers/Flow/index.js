import React                      from 'react';
import PropTypes                  from 'prop-types';
import { inject, observer }       from 'mobx-react';
import { withStyles }             from '@material-ui/core/styles';
import { Route }            from 'react-router-dom';

// Components
import Loadable                   from 'react-loadable';
import Divider                    from '@material-ui/core/Divider';
import CircularProgress           from '@material-ui/core/CircularProgress';
import Header                     from 'containers/Header';
import FlowContainer              from 'containers/Flow/FlowContainer';
import FlowHeader                 from 'containers/Flow/components/FlowHeader';
import FlowTabs                   from 'containers/Flow/components/FlowTabs';
import Content                    from 'components/Content';
import ComponentLoader            from 'components/ComponentLoader';
import ProjectSidebar             from 'components/ProjectSidebar';
import ErrorBoundary              from 'components/ErrorBoundary';
import ConfirmationDialog         from 'components/ConfirmationDialog';
import FieldDialog                from 'components/FieldDialog';

// import BusinessIcon from '@material-ui/icons/Business';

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
  loader: () => import(/* webpackChunkName: "flow-properties" */ 'containers/FlowProperties'),
  loading: ComponentLoader
});

const FlowPricing = Loadable({
  loader: () => import(/* webpackChunkName: "flow-pricing" */ 'containers/FlowPricing'),
  loading: ComponentLoader
});

const FlowForecasting = Loadable({
  loader: () => import(/* webpackChunkName: "flow-forecasting" */ 'containers/FlowForecasting'),
  loading: ComponentLoader
});

const FlowOutput = Loadable({
  loader: () => import(/* webpackChunkName: "flow-output" */ 'containers/FlowOutput'),
  loading: ComponentLoader
});

const FlowModal = Loadable({
  loader: () => import(/* webpackChunkName: "flow-modal" */ 'containers/FlowModal'),
  loading: () => null
});

const EntityModal = Loadable({
  loader: () => import(/* webpackChunkName: "entity-modal" */ 'containers/EntityModal'),
  loading: () => null
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  getFlowById: stores.flowStore.getById,
  createAssembly: stores.assemblyStore.create,
  updateAssembly: stores.assemblyStore.updateById,
  deleteAssembly: stores.assemblyStore.destroy,
  findEntities: stores.entityStore.getAllByProjectId,
  getProjectById: stores.projectStore.getById,
  updateEntityById: stores.entityStore.update,
  destroyEntity: stores.entityStore.destroy,
  flowStore: stores.flowStore,
  loading: stores.entityStore.loading,
  entities: stores.entityStore.items,
  project: stores.projectStore.item,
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

  loadData = (id) => {
    const { getFlowById, findEntities, getProjectById, flow } = this.props;
    getFlowById(id)
      .then((item) => {
        if (flow.projectId !== item.projectId) {
          getProjectById(item.projectId);
          findEntities(item.projectId);
        }
      });
  };

  onConfirmRenameEntity = name => {

    const { updateEntityById, findEntities, selectedItem, projectId, entityId } = this.props;
    const item = {
      id: selectedItem.id,
      name,
      projectId,
      entityId
    };
    updateEntityById(item)
      .then(item => findEntities(item.projectId));

  };

  onConfirmDeleteEntity = () => {

    const { destroyEntity, selectedItem } = this.props;
    destroyEntity(selectedItem);
  };

  onConfirmCreateAssembly = name => {
    const { flow: { entityId, projectId }, createAssembly } = this.props;
    createAssembly({
      name,
      entityId,
      projectId
    });
  };

  onConfirmRenameAssembly = name => {

    const { selectedItem: { id, projectId, entityId }, updateAssembly } = this.props;
    const item = {
      id,
      name,
      projectId,
      entityId
    };
    updateAssembly(item);
  };

  onConfirmDeleteAssembly = () => {

    const { selectedItem, deleteAssembly } = this.props;
    deleteAssembly(selectedItem);
  };

  onConfirmRenameFlow = name => {

    const { flowStore, selectedItem } = this.props;
    flowStore.updateById(selectedItem.id, { name });
  };

  onConfirmDeleteFlow = () => {

    const { flowStore, selectedItem } = this.props;
    flowStore.destroy(selectedItem);
  };

  onConfirmDuplicateFlow = (name) => {
    const { flowStore, selectedItem } = this.props;
    flowStore.duplicateById(selectedItem.id, { name });
  };

  render() {

    const {
      classes,
      flow,
      loading,
      match,
      viewStore,
      flowStore,
      selectedItem
    } = this.props;

    const { projectId, entityId } = flow;

    return (
      <div className={classes.root}>

        <Header position="absolute" className={classes.appBar} sidebar={
          <ProjectSidebar basePath={match.url} entityId={entityId} projectId={projectId} />
        }>
        </Header>

        <Content>

          <Route path="/flows/:flowId" render={ props => (
            <ErrorBoundary>
              <FlowContainer parentUrl={match.url} flowId={props.match.params.flowId} {...props}>

                <FlowHeader {...props} />
                <FlowTabs {...props} />
                <Divider />

                <Route exact path={`${props.match.path}`} render={ props => (<FlowPricing flowId={props.match.params.flowId} {...props} />) } />
                <Route path={`${props.match.path}/forecasting`} render={ props => (<FlowForecasting flowId={props.match.params.flowId} {...props} />) } />
                <Route path={`${props.match.path}/output`} render={ props => (<FlowOutput flowId={props.match.params.flowId} {...props} />) } />
                <Route path={`${props.match.path}/settings`} render={ props => (<FlowProperties flowId={props.match.params.flowId} {...props} />) } />
              </FlowContainer>
            </ErrorBoundary>
          )}/>
        </Content>

        { loading &&
        <CircularProgress className={classes.buttonProgress} />
        }

        <ConfirmationDialog
          open={viewStore.isDeleteEntityPromptShown}
          title={`Delete '${viewStore.selectedName}'?`}
          subheading={'Are you sure you want to delete this item?'}
          destructive={true}
          onConfirm={this.onConfirmDeleteEntity}
          onClose={viewStore.toggleDeleteEntityPrompt}
        />
        <ConfirmationDialog
          open={viewStore.isDeleteAssemblyPromptShown}
          title={`Delete '${viewStore.selectedName}'?`}
          subheading={'Are you sure you want to delete this item?'}
          destructive={true}
          onConfirm={this.onConfirmDeleteAssembly}
          onClose={viewStore.toggleDeleteAssemblyPrompt}
        />
        <ConfirmationDialog
          open={viewStore.isDeleteFlowPromptShown}
          title={`Delete '${viewStore.selectedName}'?`}
          subheading={'Are you sure you want to delete this item?'}
          destructive={true}
          onConfirm={this.onConfirmDeleteFlow}
          onClose={viewStore.toggleDeleteFlowPrompt}
        />

        <FieldDialog
          open={viewStore.isRenameEntityDialogShown}
          title="Rename Entity"
          confirmLabel="Rename"
          fullWidth
          maxWidth="xs"
          fieldValue={viewStore.selectedName}
          onConfirm={this.onConfirmRenameEntity}
          onClose={viewStore.toggleRenameEntityDialog}
        />
        <FieldDialog
          open={viewStore.isRenameAssemblyDialogShown}
          title="Rename Group"
          confirmLabel="Rename"
          fullWidth
          maxWidth="xs"
          fieldValue={viewStore.selectedName}
          onConfirm={this.onConfirmRenameAssembly}
          onClose={viewStore.toggleRenameAssemblyDialog}
        />

        <FieldDialog
          open={viewStore.isRenameFlowDialogShown}
          title="Rename Flow"
          confirmLabel="Rename"
          fullWidth
          maxWidth="xs"
          fieldValue={viewStore.selectedName}
          onConfirm={this.onConfirmRenameFlow}
          onClose={viewStore.toggleRenameFlowDialog}
        />

        <FieldDialog
          open={viewStore.isDuplicateFlowDialogShown}
          title="Duplicate Flow"
          confirmLabel="Duplicate"
          fullWidth
          maxWidth="xs"
          fieldValue={`${viewStore.selectedName} copy`}
          onConfirm={this.onConfirmDuplicateFlow}
          onClose={viewStore.toggleDuplicateFlowDialog}
        />

        <EntityModal
          key={viewStore.selected && viewStore.selected.id}
          fullWidth
          entity={viewStore.selected}
          projectId={projectId}
          open={viewStore.isCreateEntityDialogShown}
          onClose={() => viewStore.toggleCreateEntityDialog()}
        />

        <FieldDialog
          open={viewStore.isCreateAssemblyDialogShown}
          title="Create New Group"
          subheading="Please enter a name for the group"
          confirmLabel="Create"
          fullWidth
          maxWidth="xs"
          onConfirm={this.onConfirmCreateAssembly}
          onClose={viewStore.toggleCreateAssemblyDialog}
        />

        <FlowModal
          fullWidth
          projectId={projectId}
          entityId={entityId}
          assemblyId={selectedItem && selectedItem.id}
          open={viewStore.isCreateFlowDialogShown}
          onClose={() => viewStore.toggleCreateFlowDialog()}
          onConfirm={(item) => flowStore.create(item)}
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

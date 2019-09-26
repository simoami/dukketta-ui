import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { inject, Observer } from 'mobx-react';
import { makeStyles } from '@material-ui/styles';
import { compose } from 'recompose';

// Components
import Loadable from 'react-loadable';
import Button from '@material-ui/core/Button';
import CircularProgress from '@material-ui/core/CircularProgress';
import Header from 'containers/Header';
import Content from 'components/Content';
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

const Entity = ({
  entityId,
  entity,
  busy,
  viewStore,
  selectedItem,
  getEntityById,
  findEntities,
  getProjectById
}) => {
  const classes = useStyles();
  const [error, setError] = useState(null);

  useEffect(() => {
    viewStore.hideLoadingMask();
  }, []);

  useEffect(() => {
    loadData(entityId);
  }, [entityId]);

  const loadData = async id => {
    try {
      const item = await getEntityById(id);
      await findEntities(item.projectId);
      await getProjectById(item.projectId);
    } catch (err) {
      setError(err);
    }
  };

  const onAddFlow = () => {
    viewStore.setSelected(null); // prevent previously selected group from being used here.
    viewStore.toggleCreateFlowDialog();
  };

  const projectId = entity && entity.projectId;

  const primaryAction = (
    <Button variant="outlined" color="primary" onClick={onAddFlow}>
      Add a Flow
    </Button>
  );

  const emptyStateProps = {
    description:
      'Nothing to show. Select a flow from the left pane or add a new one.',
    primaryAction
  };

  return (
    <Observer>
      {() => (
        <div className={classes.root}>
          <Header
            position="absolute"
            className={classes.appBar}
            noDrawer={Boolean(error)}
            sidebar={
              <ProjectSidebar entityId={entityId} projectId={projectId} />
            }
          />

          <Content>
            <ErrorBoundary error={error}>
              <div>
                <br />
                <br />
                <br />
                <EmptyState {...emptyStateProps} />
              </div>
            </ErrorBoundary>
          </Content>

          {busy && <CircularProgress className={classes.buttonProgress} />}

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
      )}
    </Observer>
  );
};

Entity.propTypes = {
  entityId: PropTypes.string
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  getEntityById: stores.entityStore.getById,
  findEntities: stores.entityStore.getAllByProjectId,
  getProjectById: stores.projectStore.getById,
  flowStore: stores.flowStore,
  busy: stores.entityStore.busy,
  entity: stores.entityStore.item,
  selectedItem: stores.viewStore.selected
});

export default compose(inject(mapStateToProps))(Entity);

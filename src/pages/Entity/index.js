import React, { useEffect, useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import { compose } from 'recompose'
// Components
import Loadable from 'react-loadable'
import Button from '@material-ui/core/Button'
import CircularProgress from '@material-ui/core/CircularProgress'
import Content from './node_modules/components/Content'
import ErrorBoundary from './node_modules/components/ErrorBoundary'
import EmptyState from './node_modules/components/EmptyState'
import CreateFlowGroupDialog from './node_modules/components/Dialogs/CreateFlowGroupDialog'
import DuplicateFlowDialog from './node_modules/components/Dialogs/DuplicateFlowDialog'

const FlowModal = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "flow-modal" */ './node_modules/pages/flows/components/FlowModal/FlowModal'
    ),
  loading: () => null,
})

const EntityModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "entity-modal" */ './node_modules/pages/EntityModal'),
  loading: () => null,
})

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box',
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12,
  },
  // divider: theme.mixins.gutters(),
  empty: {
    marginTop: '16vh',
  },
  addButtonIcon: {
    marginRight: theme.spacing(1 / 2),
    marginTop: -theme.spacing(1),
    marginBottom: -theme.spacing(1),
  },
  leftIcon: {
    marginRight: theme.spacing(2),
  },
}))

const Entity = ({
  match,
  entity,
  busy,
  viewStore,
  selectedItem,
  getEntityById,
  findEntities,
  getProjectById,
}) => {
  const classes = useStyles()
  const { params: { entityId } } = match
  const [error, setError] = useState(null)

  const loadData = useCallback(async id => {
    try {
      const item = await getEntityById(id)
      await findEntities(item.projectId)
      await getProjectById(item.projectId)
    } catch (err) {
      setError(err)
    }
  }, [findEntities, getEntityById, getProjectById])

  const onAddFlow = () => {
    viewStore.setSelected(null) // prevent previously selected group from being used here.
    viewStore.toggleCreateFlowDialog()
  }

  const projectId = entity && entity.projectId

  const primaryAction = (
    <Button variant="outlined" color="primary" onClick={onAddFlow}>
      Add a Flow
    </Button>
  )

  const emptyStateProps = {
    description:
      'Nothing to show. Select a flow from the left pane or add a new one.',
    primaryAction,
  }

  useEffect(() => {
    loadData(entityId)
  }, [entityId, loadData])

  return (
    <Observer>
      {() => (
        <div className={classes.root}>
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

          <CreateFlowGroupDialog entityId={entity && entity.id} />

          <DuplicateFlowDialog flowId={selectedItem && selectedItem.id} />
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
  )
}

Entity.propTypes = {
  busy: PropTypes.bool,
  entity: PropTypes.object,
  selectedItem: PropTypes.object,
  match: PropTypes.object,
  getEntityById: PropTypes.func.isRequired,
  getProjectById: PropTypes.func.isRequired,
  findEntities: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
  flowStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  busy: stores.entityStore.busy,
  entity: stores.entityStore.item,
  selectedItem: stores.viewStore.selected,
  getEntityById: stores.entityStore.getById,
  getProjectById: stores.projectStore.getById,
  findEntities: stores.entityStore.getAllByProjectId,
  viewStore: stores.viewStore,
  flowStore: stores.flowStore,
})

export default compose(inject(mapStateToProps))(Entity)

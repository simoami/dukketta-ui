import React, { useEffect, useState, useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import { Route } from 'react-router-dom'
import { compose } from 'recompose'
// Components
import Loadable from 'react-loadable'
import Divider from '@material-ui/core/Divider'
import CircularProgress from '@material-ui/core/CircularProgress'
import FlowContainer from 'pages/flows/Flow/FlowContainer'
import FlowHeader from 'pages/flows/Flow/components/FlowHeader'
import FlowTabs from 'pages/flows/Flow/components/FlowTabs'
import Content from 'components/Content'
import ComponentLoader from 'components/ComponentLoader'
import ErrorBoundary from 'components/ErrorBoundary'
import CreateFlowGroupDialog from 'components/Dialogs/CreateFlowGroupDialog'
import DuplicateFlowDialog from 'components/Dialogs/DuplicateFlowDialog'

const FlowProperties = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "flow-properties" */ 'pages/flows/FlowProperties'
    ),
  loading: ComponentLoader,
})

const FlowAssumptions = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "flow-assumptions" */ 'pages/flows/FlowAssumptions'
    ),
  loading: ComponentLoader,
})

const FlowOutput = Loadable({
  loader: () =>
    import(/* webpackChunkName: "flow-output" */ 'pages/flows/FlowOutput'),
  loading: ComponentLoader,
})

const FlowModal = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "flow-modal" */ 'pages/flows/components/FlowModal/FlowModal'
    ),
  loading: () => null,
})

const EntityModal = Loadable({
  loader: () =>
    import(/* webpackChunkName: "entity-modal" */ 'pages/entities/components/EntityModal'),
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
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingRight: theme.spacing(2),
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

const Flow = ({
  flow,
  busy,
  match,
  viewStore,
  selectedItem,
  getFlowById,
  findEntities,
  getProjectById,
}) => {
  const classes = useStyles()
  const { params: { flowId } } = match
  const entityId = flow && flow.group && flow.group.entityId
  const projectId = flow && flow.group && flow.group.entity && flow.group.entity.projectId

  const [error, setError] = useState(null)

  const loadData = useCallback(async id => {
    try {
      const item = await getFlowById(id)
      if (
        projectId !== item.group.entity.projectId
      ) {
        getProjectById(item.group.entity.projectId)
        findEntities(item.group.entity.projectId)
      }
    } catch (err) {
      setError(err)
    }
  }, [findEntities, getFlowById, getProjectById, projectId])

  useEffect(() => {
    loadData(flowId)
  }, [flowId, loadData])

  return (
    <Observer>
      {() => (
        <div className={classes.root}>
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

Flow.propTypes = {
  busy: PropTypes.bool,
  flow: PropTypes.object,
  selectedItem: PropTypes.object,
  match: PropTypes.object,
  getFlowById: PropTypes.func.isRequired,
  findEntities: PropTypes.func.isRequired,
  getProjectById: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  busy: stores.entityStore.busy,
  flow: stores.flowStore.item,
  selectedItem: stores.viewStore.selected,
  getFlowById: stores.flowStore.getById,
  findEntities: stores.entityStore.getAllByProjectId,
  getProjectById: stores.projectStore.getById,
  viewStore: stores.viewStore,
})

export default compose(inject(mapStateToProps))(Flow)

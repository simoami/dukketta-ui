import React, { useCallback } from 'react'
import PropTypes from 'prop-types'
import { inject, Observer } from 'mobx-react'
import { makeStyles } from '@material-ui/core/styles'
import { Route } from 'react-router-dom'
import { compose } from 'recompose'
// Components
import Loadable from '@react-loadable/revised'
import Divider from '@material-ui/core/Divider'
import FlowContainer from 'pages/flows/Flow/FlowContainer'
import FlowHeader from 'pages/flows/Flow/components/FlowHeader'
import FlowTabs from 'pages/flows/Flow/components/FlowTabs'
import Content from 'components/Content'
import ComponentLoader from 'components/ComponentLoader'
import ErrorBoundary from 'components/ErrorBoundary'
import CreateFlowGroupDialog from 'components/Dialogs/CreateFlowGroupDialog'
import DuplicateFlowDialog from 'components/Dialogs/DuplicateFlowDialog'
import { withProject } from 'core/providers/project'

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
    import(/* webpackChunkName: "entity-modal" */ 'pages/projects/EntityModal'),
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

const ROUTE_FLOW = '/flows/:flowId'

const Flow = ({ flow, selectedItem, getProject }) => {
  const classes = useStyles()
  const entityId = flow?.group?.entityId
  const projectId = flow?.group?.entity?.projectId

  const handlePostCreateEntity = useCallback(() => {
    getProject(projectId)
  }, [getProject, projectId])

  return (
    <Observer>
      {() => (
        <div className={classes.root}>
          <Content>
            <Route
              path={ROUTE_FLOW}
              render={(props) => (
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
                      path={ROUTE_FLOW}
                      render={(props) => (
                        <FlowAssumptions flowId={props.match.params.flowId} {...props} />
                      )}
                    />
                    <Route path={`${ROUTE_FLOW}/report/:reportType`} component={FlowOutput} />
                    <Route path={`${ROUTE_FLOW}/settings`} component={FlowProperties} />
                  </ErrorBoundary>
                </FlowContainer>
              )}
            />
          </Content>

          <CreateFlowGroupDialog />
          <DuplicateFlowDialog flowId={selectedItem && selectedItem.id} />
          <EntityModal
            key={`entity-modal-${selectedItem && selectedItem.id}`}
            fullWidth
            entity={selectedItem}
            projectId={projectId}
            onSubmit={handlePostCreateEntity}
          />

          <FlowModal fullWidth />
        </div>
      )}
    </Observer>
  )
}

Flow.propTypes = {
  flow: PropTypes.object,
  getProject: PropTypes.func.isRequired,
  selectedItem: PropTypes.object,
  match: PropTypes.object,
  getProjectById: PropTypes.func.isRequired,
  viewStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  flow: stores.flowStore.item,
  selectedItem: stores.viewStore.selected,
  getProjectById: stores.projectStore.getById,
  viewStore: stores.viewStore,
})

export default compose(
  inject(mapStateToProps),
  withProject
)(Flow)

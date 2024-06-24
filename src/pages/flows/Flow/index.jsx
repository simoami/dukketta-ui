import React, { lazy, Suspense } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import { Route } from 'react-router-dom'
// Components
import Loader from '@/components/Loader'
import FlowHeader from '@/pages/flows/Flow/components/FlowHeader'
import FlowTabs from '@/pages/flows/Flow/components/FlowTabs'
import Content from '@/components/Content'
import ErrorBoundary from '@/components/ErrorBoundary'
import CreateFlowGroupDialog from '@/components/Dialogs/CreateFlowGroupDialog'
import DuplicateFlowDialog from '@/components/Dialogs/DuplicateFlowDialog'

const FlowProperties = lazy(() =>
  import(/* webpackChunkName: "flow-properties" */ '@/pages/flows/FlowProperties'),
)

const FlowAssumptions = lazy(() =>
  import(/* webpackChunkName: "flow-assumptions" */ '@/pages/flows/FlowAssumptions'),
)

const FlowOutput = lazy(() =>
  import(/* webpackChunkName: "flow-output" */ '@/pages/flows/FlowOutput'),
)

const FlowModal = lazy(() =>
  import(/* webpackChunkName: "flow-modal" */ '@/pages/flows/components/FlowModal/FlowModal'),
)

const EntityModal = lazy(() =>
  import(/* webpackChunkName: "entity-modal" */ '@/pages/projects/EntityModal'),
)

const useStyles = makeStyles((theme) => ({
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

const ROUTE_FLOW = '/:tenantId/flows/:flowId'

const Flow = ({ selectedItem }) => {
  const classes = useStyles()

  return (
    <div className={classes.root}>
      <Content>
        <Route
          path={ROUTE_FLOW}
          render={(props) => (
            <ErrorBoundary>
              <FlowHeader {...props} />
              <FlowTabs {...props} />
              <Suspense fallback={<Loader content="Loading component" active backdrop />}>
                <Route
                  exact
                  path={ROUTE_FLOW}
                  render={(props) => (
                    <FlowAssumptions flowId={props.match.params.flowId} {...props} />
                  )}
                />
                <Route path={`${ROUTE_FLOW}/report/:reportType`} component={FlowOutput} />
                <Route path={`${ROUTE_FLOW}/settings`} component={FlowProperties} />
              </Suspense>
            </ErrorBoundary>
          )}
        />
      </Content>
      <Suspense fallback={<Loader content="Loading component" active backdrop />}>
        <CreateFlowGroupDialog />
        <DuplicateFlowDialog />
        <EntityModal fullWidth />
        <FlowModal fullWidth />
      </Suspense>
    </div>
  )
}

export default Flow

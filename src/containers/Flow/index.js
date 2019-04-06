import React                      from 'react';
import PropTypes                  from 'prop-types';
import { inject, observer }       from 'mobx-react';
import { withStyles }             from '@material-ui/core/styles';
import { Route, Link }            from 'react-router-dom';

// Components
import Loadable                   from 'react-loadable';
import Button                     from '@material-ui/core/Button';
import Divider                    from '@material-ui/core/Divider';
import CircularProgress           from '@material-ui/core/CircularProgress';
import Toolbar                    from '@material-ui/core/Toolbar';
import AddIcon                    from '@material-ui/icons/AddCircle';
import BusinessIcon               from '@material-ui/icons/Business';
import MonetizationOnIcon         from '@material-ui/icons/MonetizationOn';
import Menu                       from '@material-ui/core/Menu';
import MenuItem                   from '@material-ui/core/MenuItem';
import { NavLink }                from 'react-router-dom';
import NavigateNextIcon           from '@material-ui/icons/NavigateNext';
import Header                     from 'containers/Header';
import FlowContainer              from 'containers/Flow/FlowContainer';
import FlowHeader                 from 'containers/Flow/components/FlowHeader';
import FlowTabs                   from 'containers/Flow/components/FlowTabs';
import Content                    from 'components/Content';
import ComponentLoader            from 'components/ComponentLoader';
import Breadcrumb, { BreadcrumbItem } from 'components/Breadcrumb';
import ProjectSidebar                 from 'components/ProjectSidebar';
import ErrorBoundary              from 'components/ErrorBoundary';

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

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  getFlowById: stores.flowStore.getById,
  findEntities: stores.entityStore.getAllByProjectId,
  getProjectById: stores.projectStore.getById,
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

  componentWillUnmount() {
    // enableBodyScroll(this.targetRef.current);
  }

  componentDidUpdate(prevProps) {

    if (this.props.flowId !== prevProps.flowId) {
      this.loadData(this.props.flowId);
    }
  }

  loadData = (id) => {
    const { getFlowById, findEntities, getProjectById } = this.props;
    getFlowById(id)
      .then((item) => {
        findEntities(item.projectId);
        getProjectById(item.projectId);
      });
  };

  onAddFlow = () => {

    this.props.viewStore.setSelected(null); // prevent previously selected assembly from being used here.
    this.props.viewStore.toggleCreateFlowDialog();
  };

  onBCEntityClick = entity => event => {

    const { entityStore, viewStore } = this.props;
    entityStore.getAllByProjectId(entity.project.id);
    viewStore.toggleBreadcrumbEntitiesContextMenu(event.currentTarget);
  };

  onBCEntitySelect = () => {

    this.props.viewStore.toggleBreadcrumbEntitiesContextMenu(event.currentTarget);
  };

  render() {

    const {
      classes,
      flow,
      project,
      loading,
      match,
      entities,
      viewStore,
      flowStore,
      selectedItem
    } = this.props;

    const { projectId, entityId } = flow;

    const entity = entities.find(e => e.id === entityId);

    return (
      <div className={classes.root}>

        <Header position="absolute" className={classes.appBar} sidebar={
          <ProjectSidebar basePath={match.url} entityId={entityId} projectId={projectId} />
        }>
        </Header>

        <Content topToolbar={(
          <Toolbar className={classes.toolbar}>
            <Breadcrumb
              style={{ flex: 1 }}
              maxItems={2}
              separator={NavigateNextIcon}>
              <BreadcrumbItem icon={<BusinessIcon/>} label="Projects" component={Link} to="/projects">Projects</BreadcrumbItem>
              <BreadcrumbItem icon={<BusinessIcon/>} label={project ? project.name : 'Home'} component={Link} to={`/projects/${projectId}`} />
              <BreadcrumbItem icon={<MonetizationOnIcon/>} label={entity ? entity.name : ''} onClick={this.onBCEntityClick(flow.entity)} active />
            </Breadcrumb>
            <Button color="primary" onClick={this.onAddFlow}><AddIcon className={classes.addButtonIcon}/>Add Flow</Button>
          </Toolbar>
        )}>

          <Route path="/flow/:flowId" render={ props => (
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

        <FlowModal
          fullWidth
          projectId={projectId}
          entityId={entityId}
          assemblyId={selectedItem && selectedItem.id}
          open={viewStore.isCreateFlowDialogShown}
          onClose={() => viewStore.toggleCreateFlowDialog()}
          onConfirm={(item) => flowStore.create(item)}
        />

        <Menu
          getContentAnchorEl={null}
          anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
          transformOrigin={{ horizontal: 'left', vertical: 'top' }}
          anchorEl={viewStore.breadcrumbEntitiesContextMenuEl}
          open={viewStore.isBreadcrumbEntitiesContextMenuShown}
          onClose={viewStore.toggleBreadcrumbEntitiesContextMenu}
        >
          { entities.map((e, index) => (
            <MenuItem key={`bc-menu-entities-${index}`}
              component={NavLink}
              to={`/entity/${e.id}`}
              onClick={this.onBCEntitySelect}><MonetizationOnIcon className={classes.leftIcon}/>{e.name}</MenuItem>
          ))}
        </Menu>
      </div>
    );
  }
}

Flow.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string
};

export default withStyles(styles)(Flow);

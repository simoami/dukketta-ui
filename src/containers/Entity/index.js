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
import Typography                 from '@material-ui/core/Typography';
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
import { DrawerSection }          from 'components/Drawer';
import Breadcrumb, { BreadcrumbItem } from 'components/Breadcrumb';
import Assemblies                 from './components/Assemblies';
import ErrorBoundary              from 'components/ErrorBoundary';

// import BusinessIcon from '@material-ui/icons/Business';

const styles = theme => ({
  root: {
    flexGrow: 1,
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex'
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
    marginRight: theme.spacing.unit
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
  entityStore: stores.entityStore,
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

  loadData = (id) => {
    this.props.entityStore.getById(id);
  };

  onAddFlow = () => {

    this.props.viewStore.setSelected(null); // prevent previously selected assembly from being used here.
    this.props.viewStore.toggleCreateFlowDialog();
  };

  getFlowHeader(props, classes) {
    return (<React.Fragment>
      <FlowHeader {...props} />
      <FlowTabs {...props} />
      <div className={classes.divider}><Divider/></div>
    </React.Fragment>)
  }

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
      entityId,
      entity,
      loading,
      match,
      entityStore,
      viewStore,
      flowStore,
      selectedItem
    } = this.props;

    const projectId = entity && entity.project.id;

    return (
      <div className={classes.root}>

        <Header position="absolute" className={classes.appBar} drawerContent={
          <DrawerSection title="Flows">
            <Assemblies entityBasePath={match.url} entityId={entityId} projectId={projectId} />
          </DrawerSection>
        }>

          {/*<Panel square>*/}
          {/*<PanelHeader title={entity ? entity.name : '-'} subtitle={() => (*/}
          {/*<span><BusinessIcon aria-label="Project" className="icon"/>{entity ? entity.project.name : '-'}</span>*/}
          {/*)} />*/}
          {/*</Panel>*/}
        </Header>

        <Content topToolbar={(
          <Toolbar className={classes.toolbar}>
            <Breadcrumb
              style={{ flex: 1 }}
              maxItems={2}
              separator={NavigateNextIcon}>
              <BreadcrumbItem icon={<BusinessIcon/>} label="Projects" component={Link} to="/projects">Projects</BreadcrumbItem>
              <BreadcrumbItem icon={<BusinessIcon/>} label={entity ? entity.project.name : 'Home'} component={Link} to={`/projects/${projectId}`} />
              <BreadcrumbItem icon={<MonetizationOnIcon/>} label={entity ? entity.name : ''} onClick={this.onBCEntityClick(entity)} active />
            </Breadcrumb>
            <Button color="primary" onClick={this.onAddFlow}><AddIcon className={classes.addButtonIcon}/>Add Flow</Button>
          </Toolbar>
        )}>

          <Route exact path={match.path} render={() => (
            <div>


              <Typography component="h2" variant="h1" gutterBottom>
                h1. Heading
              </Typography>
              <Typography variant="h2" gutterBottom>
                h2. Heading
              </Typography>
              <Typography variant="h3" gutterBottom>
                h3. Heading
              </Typography>
              <Typography variant="h6" gutterBottom>
                h4. Heading
              </Typography>
              <Typography variant="h5" gutterBottom>
                h5. Heading
              </Typography>
              <Typography variant="h6" gutterBottom>
                h6. Heading
              </Typography>
              <Typography variant="subtitle1" gutterBottom>
                subtitle1. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur
              </Typography>
              <Typography variant="subtitle2" gutterBottom>
                subtitle2. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur
              </Typography>
              <Typography variant="body1" gutterBottom>
                body1. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur
                unde suscipit, quam beatae rerum inventore consectetur, neque doloribus, cupiditate numquam
                dignissimos laborum fugiat deleniti? Eum quasi quidem quibusdam.
              </Typography>
              <Typography variant="body1" gutterBottom>
                body2. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur
                unde suscipit, quam beatae rerum inventore consectetur, neque doloribus, cupiditate numquam
                dignissimos laborum fugiat deleniti? Eum quasi quidem quibusdam.
              </Typography>
              <Typography variant="button" gutterBottom>
                button text
              </Typography>
              <Typography variant="caption" gutterBottom>
                caption text
              </Typography>
              <Typography variant="overline" gutterBottom>
                overline text
              </Typography>


              <Typography variant="caption" align="center" className={classes.empty}>Nothing to show. Add or select a flow from the Flows section.</Typography>
            </div>
          )}/>

          <Route path={`${match.path}/flow/:flowId`} render={ props => (
            <ErrorBoundary>
              <FlowContainer parentUrl={match.url} flowId={props.match.params.flowId} {...props}>
                { this.getFlowHeader(props, classes) }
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
          { entityStore.items.map((e, index) => (
            <MenuItem key={`bc-menu-entities-${index}`}
              component={NavLink}
              to={`/projects/${e.project.id}/entity/${e.id}`}
              onClick={this.onBCEntitySelect}><MonetizationOnIcon className={classes.leftIcon}/>{e.name}</MenuItem>
          ))}
        </Menu>

      </div>
    );
  }
}

Entity.propTypes = {
  classes: PropTypes.object.isRequired,
  entityId: PropTypes.string
};

export default withStyles(styles)(Entity);

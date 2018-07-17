import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';

// Components
import Fade                   from '@material-ui/core/Fade';
import Button                 from '@material-ui/core/Button';
import Toolbar                from '@material-ui/core/Toolbar';
import CircularProgress       from '@material-ui/core/CircularProgress';
import Divider                from '@material-ui/core/Divider';
import Menu                   from '@material-ui/core/Menu';
import MenuItem               from '@material-ui/core/MenuItem';
import ProjectModal           from 'containers/ProjectModal';
import EntityModal            from 'containers/EntityModal';
import ReportIcon             from '@material-ui/icons/Equalizer';
import EditIcon               from '@material-ui/icons/Edit';
import DeleteIcon             from '@material-ui/icons/Delete';
import Header                 from 'containers/Header';
import Content                from 'components/Content';
import ProjectList            from './components/ProjectList';
import ConfirmationDialog     from 'components/ConfirmationDialog';
import AddIcon                from '@material-ui/icons/AddCircle';
import Breadcrumb, { BreadcrumbItem } from 'components/Breadcrumb';
import BusinessIcon               from '@material-ui/icons/Business';
import NavigateNextIcon           from '@material-ui/icons/NavigateNext';

const styles1 = theme => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    position: 'relative',
    display: 'flex'
  },
  leftIcon: {
    marginRight: theme.spacing.unit * 2
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1
  },
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25
  }),
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingLeft: theme.spacing.unit * 2,
    paddingRight: theme.spacing.unit * 2
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  },
  iconLeft: {
    marginRight: theme.spacing.unit / 2,
    marginTop: -theme.spacing.unit,
    marginBottom: -theme.spacing.unit
  }
});

@inject('viewStore', 'projectStore', 'entityStore') @observer
class Projects extends React.Component {

  componentDidMount() {

    this.loadData();
    this.props.viewStore.hideLoadingMask();
  }


  onShowCreateProject = () => {

    this.props.viewStore.setSelected(null);
    this.props.viewStore.toggleCreateProjectDialog();
  };

  onShowEditProject = () => {

    this.props.viewStore.toggleCreateProjectDialog();
  };

  onShowEditEntity = () => {

    this.props.viewStore.toggleCreateEntityDialog();
  };

  loadData = () => {

    this.props.projectStore.getAll();
  };

  onConfirmCreateEditProject = (project) => {

    if (project.id) {
      this.props.projectStore.update(project);
    } else {
      this.props.projectStore.create(project);
    }
  };

  onConfirmCreateEditEntity = (entity) => {

    if (entity.id) {
      this.props.entityStore.update(entity);
    } else {
      this.props.entityStore.create(entity);
    }
  };

  render() {

    const {
      classes,
      projectStore
    } = this.props;

    // const { showCreateProject } = this.state;

    return (
      <div className={classes.root}>

        <Header position="absolute" className={classes.appBar} noDrawer />

        <Content topToolbar={(
          <Toolbar className={classes.toolbar}>
            <Breadcrumb style={{ flex: 1 }} separator={NavigateNextIcon}>
              <BreadcrumbItem icon={<BusinessIcon/>} label="Projects" active />
            </Breadcrumb>
              <Button color="primary" onClick={this.onShowCreateProject}><AddIcon className={classes.iconLeft}/>Add Project</Button>
          </Toolbar>
        )}>
          <div className={classes.content}>
            <ProjectList
              projects={projectStore.items.toJS()}
            />
          </div>
        </Content>

        {(projectStore.loading || projectStore.creating || projectStore.updating || projectStore.deleting) &&
          <CircularProgress color="inherit" className={classes.buttonProgress} />
        }

        <Menu
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          getContentAnchorEl={null}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          TransitionComponent={Fade}
          anchorEl={this.props.viewStore.projectContextMenuEl}
          open={this.props.viewStore.isProjectContextMenuShown}
          onClose={() => this.props.viewStore.toggleProjectContextMenu()}
        >
          <MenuItem onClick={() => this.props.viewStore.toggleProjectContextMenu()}><ReportIcon className={classes.leftIcon}/>View Report</MenuItem>
          <MenuItem onClick={this.onShowEditProject}><EditIcon className={classes.leftIcon}/>Edit</MenuItem>
          <Divider/>
          <MenuItem onClick={() => this.props.viewStore.toggleDeleteProjectPrompt()}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <Menu
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          getContentAnchorEl={null}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          TransitionComponent={Fade}
          anchorEl={this.props.viewStore.entityContextMenuEl}
          open={this.props.viewStore.isEntityContextMenuShown}
          onClose={() => this.props.viewStore.toggleEntityContextMenu()}
        >
          <MenuItem onClick={() => this.props.viewStore.toggleEntityContextMenu()}><ReportIcon className={classes.leftIcon}/>View Report</MenuItem>
          <MenuItem onClick={this.onShowEditEntity}><EditIcon className={classes.leftIcon}/>Edit</MenuItem>
          <Divider/>
          <MenuItem onClick={() => this.props.viewStore.toggleDeleteEntityPrompt()}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <ConfirmationDialog
          title={`Remove '${this.props.viewStore.selectedName}'?`}
          subheading={'Are you sure you want to remove this item?'}
          open={this.props.viewStore.isDeleteProjectPromptShown}
          onClose={() => this.props.viewStore.toggleDeleteProjectPrompt()}
          onConfirm={() => this.props.projectStore.destroy(this.props.viewStore.selected)}
        />

        <ConfirmationDialog
          title={`Remove '${this.props.viewStore.selectedName}'?`}
          subheading={'Are you sure you want to remove this item?'}
          open={this.props.viewStore.isDeleteEntityPromptShown}
          onClose={() => this.props.viewStore.toggleDeleteEntityPrompt()}
          onConfirm={() => this.props.projectStore.deleteProjectEntity(this.props.viewStore.selected)}
        />

        <ProjectModal
          fullWidth
          project={this.props.viewStore.selected}
          open={this.props.viewStore.isCreateProjectDialogShown}
          onClose={() => this.props.viewStore.toggleCreateProjectDialog()}
          onConfirm={this.onConfirmCreateEditProject}
        />

        <EntityModal
          fullWidth
          entity={this.props.viewStore.selected}
          open={this.props.viewStore.isCreateEntityDialogShown}
          onClose={() => this.props.viewStore.toggleCreateEntityDialog()}
          onConfirm={this.onConfirmCreateEditEntity}
        />
      </div>
    );
  }
}

Projects.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles1)(Projects);

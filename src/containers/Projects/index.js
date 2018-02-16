import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import { connect }            from 'react-redux';
import { withStyles }         from 'material-ui/styles';
import { PageLayout, Content } from 'containers/PageLayout';

// Components
import Snackbar               from 'material-ui/Snackbar';
import Button                 from 'material-ui/Button';
import { CircularProgress }   from 'material-ui/Progress';
import Header                 from 'containers/Header';
import Dialog, { 
  DialogActions, 
  DialogTitle
}                             from 'material-ui/Dialog';
import CloseIcon from 'material-ui-icons/Close';
import IconButton from 'material-ui/IconButton';

import { Panel, PanelHeader } from 'components/Panel';
import ProjectCard            from './components/ProjectCard';
import DeleteDialog          from 'components/DeleteDialog';

/* component styles */
import { styles } from './styles.scss';
import { projectActions, dialogActions } from 'core/actions';


const styles1 = theme => ({
  snackbar: {
    margin: 50 + theme.spacing.unit
  },
  snackbarContent: {
    background: '#00a2d3'
  },
  leftIcon: {
    marginRight: theme.spacing.unit / 2
  },
  rightIcon: {
    marginLeft: theme.spacing.unit / 2
  },
  pageCardHeader: {
    margin: 0
  },
  cardContent: {
    padding: 0,
    '&:last-child': {
      paddingBottom: theme.spacing.unit
    }
  },
  listItem: {
    padding: '0 24px 0 8px'
  },
  optionsAction: {
    right: '1em'
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

class Projects extends Component {
  constructor(props) {
    super(props);
    props.loadData();
  }

  state = {
    snackbarOpen: false,
    loading: false,
    creating: false,
    updating: false,
    deleting: false,
    deletePrompt: false,
    projects: [],
    item: null,
    isOpenProjectDialog: false
  };

  handleSnackbarClose = (event, reason) => {

    if (reason === 'clickaway') {
      return;
    }
    this.setState({ open: false });
  };

  handleAddProject = () => {

    console.log('Add new project');
    this.handleOpenProjectDialog();
  };

  handleOpenProjectDialog = () => {
    this.setState({isOpenProjectDialog: true});
  }
  handleCancelProjectDialog = () => {
    
    this.setState({isOpenProjectDialog: false});
  };
  render() {

    const {
      classes,
      projects,
      item,
      loading,
      creating,
      updating,
      deleting,
      deletePrompt,
      onDelete,
      onConfirmDelete,
      onCancelDelete
    } = this.props;
    const {
      snackbarOpen,
      isOpenProjectDialog
    } = this.state;

    return (
      <div className={['container', styles].join(' ')}>
        <Header />
        <Snackbar
          message="Test"
          open={snackbarOpen}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          autoHideDuration={6000} onClose={this.handleSnackbarClose}
          SnackbarContentProps={{ className: classes.snackbarContent }}
          className={classes.snackbar}
        />

        <Panel square>
          <PanelHeader title="Projects">
            <Button
              raised
              color="primary"
              onClick={this.handleAddProject}
            >
              Add Project</Button>

          <Dialog 
            open={isOpenProjectDialog}
            modal = {true}
            aria-labelledby="add-project-dialog"
            autoDetectWindowHeight={true}
            contentStyle= {{width: '100%', maxWidth: '70vw'}}>
            <DialogTitle>
              Add New Project
              <IconButton 
                color="inherit" 
                onClick={this.handleCancelProjectDialog} 
                aria-label="Close"
                iconClassName="muidocs-icon-custom-github"
                style={{float: 'right'}}
                >
                <CloseIcon/>
              </IconButton>
            </DialogTitle>
            <ProjectCard key={0} project={projects[0]}/>
            <DialogActions>
              <Button 
                color="primary"
                onClick={() => this.handleCancelProjectDialog()}>
                Cancel</Button>
              <Button
                raised
                color="primary"
                onClick={() => this.handleAddProject() }
              >
                Create</Button>
            </DialogActions>
          </Dialog>
          </PanelHeader>
        </Panel>

        <PageLayout fluid>
          <Content style={{marginTop: 20, marginLeft: 20, marginRight: 20}}>

            {(loading || creating || updating || deleting) &&
              <CircularProgress className={classes.buttonProgress} />
            }

            { projects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={() => onDelete(project)}
              />
            )) }

          </Content>
        </PageLayout>
        <DeleteDialog
          title={`Delete '${item && item.name}'?`}
          open={deletePrompt}
          onConfirmDelete={() => onConfirmDelete(item)}
          onCancelDelete={onCancelDelete}
        />
      </div>
    );
  }
}

Projects.propTypes = {
  classes: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
  projects: state.projects.items,
  loading: state.projects.loading,
  creating: state.projects.creating,
  updating: state.projects.updating,
  deleting: state.projects.deleting,
  deletePrompt: state.dialog.deletePrompt,
  item: state.dialog.item
});

const mapDispatchToProps = dispatch => {
  return {
    loadData: () => {
      dispatch(projectActions.getAll());
    },
    onDelete: item => {
      dispatch(dialogActions.deleteOpenPrompt(item));
    },
    onCancelDelete: () => {
      dispatch(dialogActions.deleteClosePrompt());
    },
    onConfirmDelete: item => {
      dispatch(dialogActions.deleteClosePrompt());
      dispatch(projectActions.deleteProject(item));
    }
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles1)(Projects));

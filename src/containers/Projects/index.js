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
import { Panel, PanelHeader } from 'components/Panel';
import ProjectCard            from './components/ProjectCard';
import ConfirmationDialog          from 'components/ConfirmationDialog';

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
    item: null
  };

  handleSnackbarClose = (event, reason) => {

    if (reason === 'clickaway') {
      return;
    }
    this.setState({ open: false });
  };

  handleAddProject = () => {

    console.log('Add new project');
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
      onShowDelete,
      onCancelDelete,
      onConfirmDeleteProject,
      onConfirmDeleteEntity
    } = this.props;
    const {
      snackbarOpen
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
                onShowDelete={onShowDelete}
                onCancelDelete={onCancelDelete}
                onConfirmDeleteProject={onConfirmDeleteProject}
                onConfirmDeleteEntity={onConfirmDeleteEntity}
              />
            )) }

          </Content>
        </PageLayout>
        <ConfirmationDialog
          open={deletePrompt}
          item={item}
        />
      </div>
    );
  }
}

Projects.propTypes = {
  classes: PropTypes.object.isRequired
};

const mapStateToProps = (state) => {
  console.log(state);
  return {
    projects: state.projects.items,
    loading: state.projects.loading,
    creating: state.projects.creating,
    updating: state.projects.updating,
    deleting: state.projects.deleting,
    deletePrompt: state.dialog.deletePrompt,
    item: state.dialog.item
  };
};

const mapDispatchToProps = dispatch => {
  return {
    loadData: () => {
      dispatch(projectActions.getAll());
    },
    onShowDelete: item => {
      dispatch(dialogActions.openConfirmationDialog(item));
    },
    onCancelDelete: (item) => {
      dispatch(dialogActions.closeConfirmationDialog(item));
    },
    onConfirmDeleteProject: item => {
      dispatch(dialogActions.closeConfirmationDialog());
      dispatch(projectActions.deleteProject(item));
    },
    onConfirmDeleteEntity: item => {
      dispatch(dialogActions.closeConfirmationDialog());
      dispatch(projectActions.deleteEntity(item));
    }
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles1)(Projects));

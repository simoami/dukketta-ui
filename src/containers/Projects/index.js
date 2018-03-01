import React                  from 'react';
import PropTypes              from 'prop-types';
import { connect }            from 'react-redux';
import { withStyles }         from 'material-ui/styles';
// Components
import Snackbar               from 'material-ui/Snackbar';
import Button                 from 'material-ui/Button';
import { CircularProgress }   from 'material-ui/Progress';
import Header                 from 'containers/Header';
import { PageLayout, Content } from 'containers/PageLayout';
import { Panel, PanelHeader } from 'components/Panel';
import ProjectList            from './components/ProjectList';
import { projectActions } from 'core/actions';

const styles1 = theme => ({
  snackbar: {
    margin: 50 + theme.spacing.unit
  },
  snackbarContent: {
    background: '#00a2d3'
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

class Projects extends React.Component {

  componentDidMount() {
    this.props.loadData();
  }

  state = {
    snackbarOpen: false,
    loading: false,
    creating: false,
    updating: false,
    deleting: false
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
      loading,
      creating,
      updating,
      deleting,
      loadData,
      onDeleteProject,
      onDeleteEntity
    } = this.props;

    const {
      snackbarOpen
    } = this.state;

    return (
      <div className={'container'}>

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
          <Content>
              <ProjectList
                projects={projects}
                loadData={loadData}
                onDeleteProject={onDeleteProject}
                onDeleteEntity={onDeleteEntity}
              />
          </Content>
        </PageLayout>

        {(loading || creating || updating || deleting) &&
          <CircularProgress className={classes.buttonProgress} />
        }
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
  deleting: state.projects.deleting
});

const mapDispatchToProps = dispatch => {
  return {
    loadData: () => {
      dispatch(projectActions.getAll());
    },
    onDeleteProject: item => {
      dispatch(projectActions.deleteProject(item));
    },
    onDeleteEntity: item => {
      dispatch(projectActions.deleteEntity(item));
    }
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles1)(Projects));

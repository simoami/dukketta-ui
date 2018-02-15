import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import {connect}              from 'react-redux';
import { withStyles }         from 'material-ui/styles';
import { PageLayout, Content } from 'containers/PageLayout';

// Components
import Snackbar               from 'material-ui/Snackbar';
import Button                 from 'material-ui/Button';
import Header                 from 'containers/Header';
import { Panel, PanelHeader } from 'components/Panel';
import ProjectCard            from './components/ProjectCard';
import DeleteProject          from './components/DeleteProject';

/* component styles */
import { styles } from './styles.scss';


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
  }
});

class Projects extends Component {
  constructor(props) {
    super(props);
  }

  state = {
    snackbarOpen: false,
    projectToDelete: null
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

    const { classes, projectToDelete } = this.props;
    const {
      snackbarOpen
    } = this.state;

    const projects = [
      {
        id: 1,
        name: 'Default Project',
        description: 'This is a short summary of the project',
        entities: [
          { id: 1, name: 'Entity One', description: 'This is a short summary of the entity' },
          { id: 2, name: 'Entity Two', description: null }
        ]
      },
      {
        id: 2,
        name: 'Second Project',
        description: null,
        entities: [
          { id: 3, name: 'Entity Three', description: 'This is a short summary of the entity' }
        ]
      }
    ];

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

            { projects.map(project => (<ProjectCard key={project.id} project={project}/>)) }

          </Content>
        </PageLayout>
        <DeleteProject project={projectToDelete} />
      </div>
    );
  }
}

Projects.propTypes = {
  classes: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
  projectToDelete: state.projects.projectToDelete
});

export default connect(mapStateToProps)(withStyles(styles1)(Projects));

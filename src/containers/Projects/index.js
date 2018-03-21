import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer } from 'mobx-react';
import { withStyles }         from 'material-ui/styles';
// Components
import Button                 from 'material-ui/Button';
import Toolbar                from 'material-ui/Toolbar';
import Typography             from 'material-ui/Typography';
import { CircularProgress }   from 'material-ui/Progress';
import Header                 from 'containers/Header';
import Content                    from 'components/Content';
import ProjectList            from './components/ProjectList';

const styles1 = theme => ({
  root: {
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    position: 'relative'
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
    boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

@inject('projectStore')
@observer
class Projects extends React.Component {

  state = {
    showCreateProject: false
  };
  
  componentDidMount() {
    this.loadData();
  }

  onShowCreateProject = () => {

    this.setState({ showCreateProject: true });
  };

  onCloseModal = () => {

    this.setState({ showCreateProject: false });
  };

  loadData = () => {
    this.props.projectStore.getAll();
  };

  onDeleteProject = item => {
    this.props.projectStore.deleteProject(item);
  };

  onDeleteEntity = item => {
    this.props.projectStore.deleteProjectEntity(item)
  };

  render() {

    const {
      classes,
      projectStore
    } = this.props;

    // const { showCreateProject } = this.state;

    return (
      <div className={classes.root}>

        <Header position="absolute" className={classes.appBar} />

        <Content>
          <Toolbar className={classes.toolbar}>
            <Typography variant="subheading" style={{ flex: 1 }}>Projects</Typography>
            <Button variant="raised" color="primary" onClick={this.onShowCreateProject}>Add Project</Button>
          </Toolbar>
          <div className={classes.content}>
            <ProjectList
              projects={projectStore.items.toJS()}
              loadData={this.loadData}
              onDeleteProject={this.onDeleteProject}
              onDeleteEntity={this.onDeleteEntity}
            />
          </div>
        </Content>

        {(projectStore.loading || projectStore.creating || projectStore.updating || projectStore.deleting) &&
          <CircularProgress className={classes.buttonProgress} />
        }
      </div>
    );
  }
}

Projects.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles1)(Projects);

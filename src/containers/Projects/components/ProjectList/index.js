import React, { Component }   from 'react';
import PropTypes              from 'prop-types';
import Fade                   from 'material-ui/transitions/Fade';
import { withStyles }         from 'material-ui/styles';

// Components
import Divider                from 'material-ui/Divider';
import Menu, { MenuItem }     from 'material-ui/Menu';
import ConfirmationDialog     from 'components/ConfirmationDialog';
import ProjectCard            from '../ProjectCard';
import EntityModal            from 'containers/EntityModal';
import {
  Equalizer as ReportIcon,
  Edit as EditIcon,
  Delete as DeleteIcon
}                             from 'material-ui-icons';

const styles1 = theme => ({
  leftIcon: {
    marginRight: theme.spacing.unit * 2
  }
});

class ProjectList extends Component {

  state = {
    project: null,
    entity: null,
    projectOptionsAnchorEl: null,
    entityOptionsAnchorEl: null,
    showDeleteProject: false,
    showDeleteEntity: false,
    showCreateEntity: false
  };

  onShowProjectMenu = project => event => {

    this.setState({ project, projectOptionsAnchorEl: event.currentTarget });
  };

  onShowEntityMenu = entity => event => {

    this.setState({ entity, entityOptionsAnchorEl: event.currentTarget });
  };

  onShowCreateEntity = (project, entity) => {

    this.setState({ entity, showCreateEntity: true });
  };

  onOptionsClose = () => {

    this.setState({
      projectOptionsAnchorEl: null,
      entityOptionsAnchorEl: null
    });
  };

  onDeleteProject = () => {
    this.onOptionsClose();
    this.setState({ showDeleteProject: true })
  };

  onDeleteEntity = () => {
    this.onOptionsClose();
    this.setState({ showDeleteEntity: true })
  };

  onCloseDialog = () => {
    this.setState({
      showDeleteProject: false,
      showDeleteEntity: false,
      showCreateEntity: false
    });
  };

  render() {

    const {
      classes,
      projects,
      onDeleteProject,
      onDeleteEntity
    } = this.props;

    const {
      project,
      entity,
      projectOptionsAnchorEl,
      entityOptionsAnchorEl,
      showDeleteProject,
      showDeleteEntity,
      showCreateEntity
    } = this.state;

    return (
      <div style={{flex: 1}}>
        { projects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
            onShowProjectMenu={this.onShowProjectMenu}
            onShowEntityMenu={this.onShowEntityMenu}
            onShowCreateEntity={this.onShowCreateEntity}
            onDeleteProject={onDeleteProject}
            onDeleteEntity={onDeleteEntity}
          />
        )) }

        <Menu
          anchorEl={projectOptionsAnchorEl}
          open={Boolean(projectOptionsAnchorEl)}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          getContentAnchorEl={null}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          transition={Fade}
          onClose={this.onOptionsClose}
        >
          <MenuItem onClick={this.onOptionsClose}><EditIcon className={classes.leftIcon}/>Edit</MenuItem>
          <MenuItem onClick={this.onOptionsClose}><ReportIcon className={classes.leftIcon}/>View Report</MenuItem>
          <Divider/>
          <MenuItem onClick={this.onDeleteProject}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <ConfirmationDialog
          open={Boolean(showDeleteProject)}
          title={`Remove '${project && project.name}'?`}
          subheading={'Are you sure you want to remove this item?'}
          onConfirm={() => onDeleteProject(project)}
          onClose={this.onCloseDialog}
        />
        <Menu
          anchorEl={entityOptionsAnchorEl}
          open={Boolean(entityOptionsAnchorEl)}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          getContentAnchorEl={null}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          transition={Fade}
          onClose={this.onOptionsClose}
        >
          <MenuItem onClick={this.onOptionsClose}><ReportIcon className={classes.leftIcon}/>View Report</MenuItem>
          <Divider/>
          <MenuItem onClick={() => this.onDeleteEntity(entity)}><DeleteIcon className={classes.leftIcon}/>Remove</MenuItem>
        </Menu>

        <ConfirmationDialog
          open={showDeleteEntity}
          title={`Remove '${entity && entity.name}'?`}
          subheading={'Are you sure you want to remove this item?'}
          onConfirm={() => onDeleteEntity(entity)}
          onClose={this.onCloseDialog}
        />

        <EntityModal
          open={showCreateEntity}
          fullWidth
          onConfirm={this.onCloseDialog}
          onCancel={this.onCloseDialog}
        />
      </div>
    );
  }
}

ProjectList.propTypes = {
  projects: PropTypes.arrayOf(PropTypes.object).isRequired,
  loadData: PropTypes.func.isRequired,
  onDeleteProject: PropTypes.func.isRequired,
  onDeleteEntity: PropTypes.func.isRequired
};

export default withStyles(styles1)(ProjectList);

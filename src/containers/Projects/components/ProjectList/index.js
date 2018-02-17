import React, { Component }   from 'react';
import PropTypes              from 'prop-types';

// Components
import ProjectCard            from '../ProjectCard';

class ProjectList extends Component {

  render() {

    const {
      projects,
      onShowDelete,
      onCancelDelete,
      onConfirmDeleteProject,
      onConfirmDeleteEntity
    } = this.props;

    return (
      <div style={{flex: 1}}>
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
      </div>
    );
  }
}

ProjectList.propTypes = {
  projects: PropTypes.arrayOf(PropTypes.object).isRequired,
  loadData: PropTypes.func.isRequired,
  onShowDelete: PropTypes.func.isRequired,
  onCancelDelete: PropTypes.func.isRequired,
  onConfirmDeleteProject: PropTypes.func.isRequired,
  onConfirmDeleteEntity: PropTypes.func.isRequired
};

export default ProjectList;

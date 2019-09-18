import React from 'react';
import { compose } from 'recompose';
import PropTypes from 'prop-types';
import { inject, Observer } from 'mobx-react';

// Components
import ProjectCard from '../ProjectCard';

const ProjectList = ({ projects }) => {
  return (
    <Observer>
      {() => (
        <div style={{ flex: 1 }}>
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </Observer>
  );
};

ProjectList.propTypes = {
  projects: PropTypes.arrayOf(PropTypes.object)
};

const mapStateToProps = stores => ({
  projects: stores.projectStore.items
});

export default compose(inject(mapStateToProps))(ProjectList);

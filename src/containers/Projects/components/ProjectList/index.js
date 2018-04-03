import React, { Component }   from 'react';
import { inject, observer }   from 'mobx-react';

// Components
import ProjectCard            from '../ProjectCard';

@inject('projectStore') @observer
class ProjectList extends Component {

  render() {

    const {
      items
    } = this.props.projectStore;

    return (
      <div style={{flex: 1}}>
        { items.map(item => (
          <ProjectCard
            key={item.id}
            project={item}
          />
        )) }
      </div>
    );
  }
}

export default ProjectList;

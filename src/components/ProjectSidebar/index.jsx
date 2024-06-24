import React from 'react'
import PropTypes from 'prop-types'
import { useToggle } from 'react-use'
import { AiOutlineAppstoreAdd as AddIcon } from 'react-icons/ai'
import EntityList from './EntityList'
import ProjectActionBar from './ProjectActionBar'

const ProjectSidebar = ({
  project,
}) => {
  const [showControls, toggleShowControls] = useToggle(false)
  const actions = [
    {
      id: 'show-controls',
      icon: <AddIcon />,
      label: 'Add',
      active: showControls,
      onClick: () => toggleShowControls(),
    },
  ]
  return (
    <>
      <ProjectActionBar actions={actions} />
      <EntityList projectId={project?.id} showControls={showControls} />
    </>
  )
}

ProjectSidebar.propTypes = {
  project: PropTypes.object,
}

export default ProjectSidebar

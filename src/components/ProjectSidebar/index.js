import React from 'react'
import PropTypes from 'prop-types'
import { compose } from 'recompose'
import { inject, Observer } from 'mobx-react'
import { withRouter } from 'react-router-dom'
import { useToggle } from 'react-use'
import { AiOutlineAppstoreAdd as AddIcon } from 'react-icons/ai'
import EntityList from './EntityList'
import ProjectActionBar from './ProjectActionBar'

const ProjectSidebar = ({
  match,
  // entity,
  // flow,
  groupStore,
  // viewStore,
}) => {
  const [showControls, toggleShowControls] = useToggle(false)
  // let { params: { projectId, entityId, flowId } } = match
  // if (flowId && flow) {
  //   entityId = flow.group.entity.id
  //   projectId = flow.group.entity.project.id
  // }
  // if (entityId && entity) {
  //   projectId = entity.projectId
  // }

  // const loadData = useCallback(id => {
  //   id && groupStore.getAll(id)
  // }, [groupStore])

  // const onAddEntity = useCallback(() => {
  //   viewStore.setSelected(null)
  //   viewStore.toggleCreateEntityDialog()
  // }, [viewStore])

  // const entitiesActions = [{ tooltip: 'Add Entity', onClick: onAddEntity }]

  // useEffect(() => {
  //   loadData(entityId)
  // }, [entityId, loadData])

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
    <Observer>{() => (
      <>
        <ProjectActionBar actions={actions} />
        <EntityList showControls={showControls} />
      </>
    )}
    </Observer>
  )
}

ProjectSidebar.propTypes = {
  // entity: PropTypes.object,
  // flow: PropTypes.object,
  // viewStore: PropTypes.object.isRequired,
  groupStore: PropTypes.object.isRequired,
}

const mapStateToProps = stores => ({
  // project: stores.projectStore.item,
  // entity: stores.entityStore.item,
  // flow: stores.flowStore.item,
  viewStore: stores.viewStore,
  groupStore: stores.groupStore,
})

export default compose(
  inject(mapStateToProps),
  withRouter,
)(ProjectSidebar)

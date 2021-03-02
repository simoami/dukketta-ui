import React, { useCallback, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { getDisplayName, compose } from 'recompose'
import { useParams } from 'react-router-dom'
import { inject, Observer } from 'mobx-react'

const mapStateToProps = stores => ({
  getProject: stores.projectStore.getById,
  getFlow: stores.flowStore.getById,
})

const withProject = BaseComponent => {
  const WithProject = ({ getProject, getFlow, ...props }) => {
    const [project, setProject] = useState(null)
    const { projectId, flowId } = useParams()

    const loadData = useCallback(
      async () => {
        try {
          let id = projectId
          if (!id && flowId) {
            const { flow } = await getFlow(flowId, { params: { include: 'group.entity' } })
            if (flow) {
              id = flow?.group.entity.projectId
            }
          }
          if (id) {
            const { project } = await getProject(id, { params: { include: 'entities.groups.flows' } })
            setProject({ ...project })
          }
        } catch (err) {
          console.error(err)
        }
      },
      [projectId, flowId, getProject, getFlow],
    )
    useEffect(() => {
      loadData()
    }, [loadData])

    return (
      <Observer>
        {() => (
          <BaseComponent
            {...props}
            project={project}
            reloadProject={loadData}
          />
        )}
      </Observer>
    )
  }
  WithProject.displayName = `withProject(${getDisplayName(BaseComponent)})`

  return compose(
    inject(mapStateToProps),
  )(WithProject)
}

withProject.propTypes = {
  BaseComponent: PropTypes.any,
}

export default withProject

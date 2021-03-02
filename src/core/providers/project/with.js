import React, { useCallback, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getDisplayName } from 'recompose'
import Context from './Context'
import { useProject } from '.'

const withContainer = (Component) => {
  const ChildComponent = (props) => {
    const { projectId, flowId } = useParams()
    const { getProject, getProjectByFlowId } = useProject()
    const loadData = useCallback(async () => {
      try {
        if (!projectId && flowId) {
          await getProjectByFlowId(flowId)
        } else if (projectId) {
          await getProject(projectId)
        }
      } catch (err) {
        console.error(err)
      }
    }, [projectId, flowId, getProject, getProjectByFlowId])

    // first time loading
    useEffect(() => {
      loadData()
    }, [loadData])

    return (
      <Context.Consumer>
        {(value) => (<Component {...value} {...props} />)}
      </Context.Consumer>
    )
  }
  ChildComponent.displayName = `withProject(${getDisplayName(Component)})`

  return ChildComponent
}

export default withContainer

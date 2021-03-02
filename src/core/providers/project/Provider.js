import { inject } from 'mobx-react'
import React, { useCallback, useReducer } from 'react'
import { compose } from 'recompose'
import Context from './Context'

function reducer(state, action) {
  const { type, payload } = action
  switch (type) {
    case 'LOADING':
      return {
        ...state,
        loading: true,
      }
    case 'LOADED':
      return {
        ...state,
        loading: false,
      }
    case 'LIST':
      return {
        ...state,
        projects: payload,
      }
    case 'GET':
      return {
        ...state,
        project: payload,
      }
    case 'CREATE':
      return {
        ...state,
        project: payload,
      }
    case 'UPDATE':
      return state
    case 'DELETE':
      return {
        ...state,
        project: null,
      }
    default:
      throw new Error()
  }
}
const initialState = {
  project: null,
  projects: [],
  error: null,
  loading: false,
}
const Provider = ({ children, get, loadFlow, list, create, update, destroy }) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  const getProject = useCallback(async (id) => {
    try {
      dispatch({ type: 'LOADING' })
      const { project } = await get(id, { params: { include: 'entities.groups.flows' } })
      dispatch({ type: 'GET', payload: project })
      dispatch({ type: 'LOADED' })
      return project
    } catch (err) {
      console.error(err)
      return null
    }
  }, [get])

  const getProjectByFlowId = useCallback(
    async (flowId) => {
      try {
        if (flowId) {
          dispatch({ type: 'LOADING' })
          const { flow } = await loadFlow(flowId, { params: { include: 'group.entity' } })
          const projectId = flow?.group?.entity?.projectId
          if (projectId) {
            const project = await getProject(projectId)
            return project
          }
        }
      } catch (err) {
        console.error(err)
      }
      return null
    },
    [loadFlow, getProject]
  )

  const listProjects = useCallback(
    async () => {
      try {
        dispatch({ type: 'LOADING' })
        const projects = await list()
        dispatch({ type: 'LIST', payload: projects })
        dispatch({ type: 'LOADED' })
        return projects
      } catch (err) {
        console.error(err)
      }
      return null
    },
    [list]
  )

  const createProject = useCallback(
    async (body) => {
      try {
        dispatch({ type: 'LOADING' })
        const project = await create(body)
        dispatch({ type: 'CREATE', payload: project })
        dispatch({ type: 'LOADED' })
      } catch (err) {
        console.error(err)
      }
    },
    [create]
  )

  const updateProject = useCallback(async (body) => {
    try {
      if (body?.id) {
        dispatch({ type: 'LOADING' })
        const project = await update(body)
        dispatch({ type: 'UPDATE', payload: project })
        dispatch({ type: 'LOADED' })
      }
    } catch (err) {
      console.error(err)
    }
  }, [update])

  const deleteProject = useCallback(async (id) => {
    dispatch({ type: 'DELETE', id })
  }, [])

  return (
    <Context.Provider
      value={{
        ...state,
        getProject,
        getProjectByFlowId,
        listProjects,
        createProject,
        updateProject,
        deleteProject,
      }}
    >
      {children}
    </Context.Provider>
  )
}

const mapStateToProps = (stores) => ({
  loadFlow: stores.flowStore.getById,
  get: stores.projectStore.getById,
  list: stores.projectStore.getAll,
  create: stores.projectStore.create,
  update: stores.projectStore.update,
  destroy: stores.projectStore.delete,
})

export default compose(inject(mapStateToProps))(Provider)

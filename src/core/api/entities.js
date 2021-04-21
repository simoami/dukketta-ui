import { useQuery, useQueryClient, useMutation } from 'react-query'
import { EntityService } from 'core/services'
import { notifyInfo, notifyError } from 'components/Notifications'
import { extractError } from 'core/helpers/common'

// const REFRESH_INTERVAL = 10 * 1000

export function useEntities(projectId) {
  const cacheKey = ['entities', { id: projectId || undefined }]
  const query = async () => {
    try {
      const {
        data: { entities },
      } = await EntityService.list(projectId, {
        sort: 'createdAt',
      })
      return entities
    } catch (err) {
      throw extractError(err)
    }
  }
  return useQuery(cacheKey, query, {
    refetchOnWindowFocus: false,
  })
}

export function useEntity(id) {
  const cacheKey = ['entity', { id: id || undefined }]
  const query = async () => {
    try {
      const {
        data: { entity },
      } = await EntityService.get(id)
      return entity
    } catch (err) {
      throw extractError(err)
    }
  }
  return useQuery(cacheKey, query, {
    enabled: !!id,
    refetchOnWindowFocus: false,
  })
}

export function useCreateEntity() {
  const queryClient = useQueryClient()
  const mutator = async (data) => {
    const {
      data: { entity },
    } = await EntityService.create(data)
    return entity
  }
  return useMutation(mutator, {
    onSuccess: (data) => {
      // update cache for entity by id
      const cacheKey = ['entity', { id: data.id }]
      queryClient.setQueryData(cacheKey, data)
      // invalidate cache for project by entity.projectId
      const projectCacheKey = ['project', { id: data.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
      notifyInfo(`Entity "${data.name}" successfully created`)
    },
    onError: (error) => {
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useUpdateEntity() {
  const queryClient = useQueryClient()
  const mutator = async (data) => {
    const {
      data: { entity },
    } = await EntityService.update(data.id, data)
    return entity
  }
  return useMutation(mutator, {
    // Removed onMutate because the passed record didn't have the entity.groups node
    // causing the entity to appear empty in the UI
    onSuccess: (data) => {
      // update cache for entity by id
      const cacheKey = ['entity', { id: data.id }]
      queryClient.setQueryData(cacheKey, data)
      // invalidate cache for project by entity.projectId
      const projectCacheKey = ['project', { id: data.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
      notifyInfo(`Entity "${data.name}" successfully updated`)
    },
    onError: (error) => {
      // const cacheKey = ['project', { id: variables.id }]
      // queryClient.setQueryData(cacheKey, context.oldProject)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useDeleteEntity() {
  const queryClient = useQueryClient()
  const mutator = async (data) => EntityService.destroy(data.id)
  return useMutation(mutator, {
    onMutate: async (data) => {
      const cacheKey = ['project', { id: data.projectId }]
      const oldProject = queryClient.getQueryData(cacheKey)
      if (!oldProject) return { oldProject }
      // update cache for project by entity.projectId
      const entities = oldProject.entities.filter((v) => v.id !== data.id)
      queryClient.setQueryData(cacheKey, () => ({ ...oldProject, entities }))
      return { oldProject }
    },
    onSuccess: (data, variables) => {
      // update cache for entity by id
      const cacheKey = ['entity', { id: data.id }]
      queryClient.invalidateQueries(cacheKey)
      // invalidate cache for project by entity.projectId
      const projectCacheKey = ['project', { id: data.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
      notifyInfo(`Entity "${variables.name}" successfully deleted`)
    },
    onError: (error, variables, context) => {
      const cacheKey = ['project', { id: variables.projectId }]
      queryClient.setQueryData(cacheKey, context.oldProject)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useRearrangeEntity() {
  const queryClient = useQueryClient()
  const mutator = async ({ entityId, position }) => {
    await EntityService.rearrange(entityId, position)
  }
  return useMutation(mutator, {
    onMutate: async (variables) => {
      const cacheKey = ['project', { id: variables.projectId }]
      const project = queryClient.getQueryData(cacheKey)
      if (!project) return
      // rearrange group to provide instant D'n'D feedback
      const oldIndex = project.entities.findIndex((g) => g.id === variables.entityId)
      if (oldIndex > -1) {
        const [entity] = project.entities.splice(oldIndex, 1)
        project.entities.splice(variables.position, 0, entity)
      }
      queryClient.setQueryData(cacheKey, () => ({ ...project }))
    },
    onSuccess: (data, variables) => {
      // invalidate cache for project
      const projectCacheKey = ['project', { id: variables.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
    },
    onError: (error) => {
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

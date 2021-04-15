import { useQuery, useQueryClient, useMutation } from 'react-query'
import { GroupService } from 'core/services'
import { notifyInfo, notifyError } from 'components/Notifications'
import { extractError } from 'core/helpers/common'

// const REFRESH_INTERVAL = 10 * 1000

export function useGroups(projectId) {
  const cacheKey = ['group', { id: projectId || undefined }]
  const query = async () => {
    try {
      const {
        data: { groups },
      } = await GroupService.list(projectId, {
        sort: 'createdAt',
      })
      return groups
    } catch (err) {
      throw extractError(err)
    }
  }
  return useQuery(cacheKey, query, {
    refetchOnWindowFocus: false,
  })
}

export function useGroup(id) {
  const cacheKey = ['group', { id: id || undefined }]
  const query = async () => {
    try {
      const {
        data: { group },
      } = await GroupService.get(id)
      return group
    } catch (err) {
      throw extractError(err)
    }
  }
  return useQuery(cacheKey, query, {
    enabled: !!id,
    refetchOnWindowFocus: false,
  })
}

export function useCreateGroup() {
  const queryClient = useQueryClient()
  const mutator = async (data) => {
    const {
      data: { group },
    } = await GroupService.create(data.group)
    return group
  }
  return useMutation(mutator, {
    onSuccess: (data, variables) => {
      // update cache for group by id
      const cacheKey = ['group', { id: data.id }]
      queryClient.setQueryData(cacheKey, data)
      // invalidate cache for project by group.projectId
      const projectCacheKey = ['project', { id: variables.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
      notifyInfo(`Group "${data.name}" successfully created`)
    },
    onError: (error) => {
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useUpdateGroup() {
  const queryClient = useQueryClient()
  const mutator = async (data) => {
    const {
      data: { group },
    } = await GroupService.update(data.group.id, data.group)
    return group
  }
  return useMutation(mutator, {
    // Removed onMutate because the passed record didn't have the group.flows node
    // causing the group to appear empty in the UI
    onSuccess: (data, variables) => {
      // update cache for group by id
      const cacheKey = ['group', { id: data.id }]
      queryClient.setQueryData(cacheKey, data)
      // invalidate cache for project by group.projectId
      const projectCacheKey = ['project', { id: variables.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
      notifyInfo(`Group "${data.name}" successfully updated`)
    },
    onError: (error) => {
      // const cacheKey = ['project', { id: variables.id }]
      // queryClient.setQueryData(cacheKey, context.oldProject)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useDeleteGroup() {
  const queryClient = useQueryClient()
  const mutator = async ({ group }) => GroupService.destroy(group.id)
  return useMutation(mutator, {
    // onMutate: async (data) => {
    //   const cacheKey = ['project', { id: data.projectId }]
    //   const oldProject = queryClient.getQueryData(cacheKey)
    //   if (!oldProject) return { oldProject }
    //   // update cache for project by group.projectId
    //   const groups = oldProject.groups.filter((v) => v.id !== data.id)
    //   queryClient.setQueryData(cacheKey, () => ({ ...oldProject, groups }))
    //   return { oldProject }
    // },
    onSuccess: (data, variables) => {
      // update cache for group by id
      const cacheKey = ['group', { id: data.id }]
      queryClient.invalidateQueries(cacheKey)
      // invalidate cache for project by group.projectId
      const projectCacheKey = ['project', { id: variables.projectId }]
      queryClient.invalidateQueries(projectCacheKey)
      // invalidate cache for projects list
      queryClient.invalidateQueries('projects')
      notifyInfo(`Group "${variables.group.name}" successfully deleted`)
    },
    onError: (error) => {
      // const cacheKey = ['project', { id: variables.projectId }]
      // queryClient.setQueryData(cacheKey, context.oldProject)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useRearrangeGroup() {
  const queryClient = useQueryClient()
  const mutator = async ({ groupId, entityId, position }) => {
    await GroupService.rearrange(groupId, entityId, position)
  }
  return useMutation(mutator, {
    onMutate: async (variables) => {
      const cacheKey = ['project', { id: variables.projectId }]
      const project = queryClient.getQueryData(cacheKey)
      if (!project) return { oldProject: project }
      // rearrange group to provide instant D'n'D feedback
      let group, targetEntity
      for (let i = 0, len = project.entities.length; i < len; i++) {
        const entity = project.entities[i]
        const groups = entity.groups
        const oldIndex = groups.findIndex(g => g.id === variables.groupId)
        if (oldIndex === -1) continue
        [group] = groups.splice(oldIndex, 1)
        targetEntity = group.entityId === variables.entityId
          ? entity
          : project.entities.find((entity) => entity.id === variables.entityId)
        break
      }
      targetEntity.groups.splice(variables.position, 0, group)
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

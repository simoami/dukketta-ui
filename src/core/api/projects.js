import { useQuery, useQueryClient, useMutation } from 'react-query'
import { ProjectService } from 'core/services'
import { notifyInfo, notifyError } from 'components/Notifications'
import { extractError } from 'core/helpers/common'

// const REFRESH_INTERVAL = 10 * 1000

export function useProjects() {
  const cacheKey = ['projects']
  const query = async () => {
    try {
      const {
        data: { projects },
      } = await ProjectService.list({
        sort: '-createdAt',
      })
      return projects
    } catch (err) {
      throw extractError(err)
    }
  }
  return useQuery(cacheKey, query, {
    // staleTime: 5 * 1000,
    // useErrorBoundary: true,
    // retry: false,
    // refetchIntervalInBackground: false,
    refetchOnWindowFocus: false,
    // refetchInterval: REFRESH_INTERVAL,
  })
}

export function useProject(id, options) {
  const cacheKey = ['project', { id: id || undefined, ...options }]
  const query = async () => {
    try {
      const {
        data: { project },
      } = await ProjectService.get(id, { params: { include: 'entities.groups.flows' }, ...options })
      return project
    } catch (err) {
      throw extractError(err)
    }
  }
  return useQuery(cacheKey, query, {
    enabled: !!id,
    staleTime: 5 * 1000,
    refetchOnWindowFocus: false,
  })
}

export function useProjectByFlowId(flowId, options) {
  const cacheKey = ['project', { flowId, ...options }]
  const query = async () => {
    const {
      data: { project },
    } = await ProjectService.getByFlowId(flowId, {
      params: { include: 'entities.groups.flows' },
      ...options,
    })
    return project
  }
  return useQuery(cacheKey, query, {
    enabled: !!flowId,
    refetchOnWindowFocus: false,
    staleTime: 5 * 1000,
  })
}

export function useCreateProject() {
  const queryClient = useQueryClient()
  const mutator = async (data) => {
    const {
      data: { project },
    } = await ProjectService.create(data)
    return project
  }
  return useMutation(mutator, {
    onMutate: async (data) => {
      await queryClient.cancelQueries('projects')
      const oldItems = queryClient.getQueryData('projects')
      if (!oldItems) return { oldItems }
      // optimistic update for projects
      // order reflects reverse sorting direction on front page
      const items = [{ ...data, id: 'dynamic', projectMemberships: [] }, ...oldItems]
      queryClient.setQueryData('projects', () => items)
      // optimistic update for current project
      return { oldItems }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries('projects')
      const cacheKey = ['project', { id: data.id }]
      queryClient.setQueryData(cacheKey, data)
    },
    onError: (error, _variables, context) => {
      queryClient.setQueryData('projects', context.oldItems)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useUpdateProject() {
  const queryClient = useQueryClient()
  const mutator = async (data) => {
    const {
      data: { project },
    } = await ProjectService.update(data.id, data)
    return project
  }
  return useMutation(mutator, {
    onMutate: async (data) => {
      await queryClient.cancelQueries('projects')
      const oldItems = queryClient.getQueryData('projects')
      if (!oldItems) return { oldItems }
      // optimistic update for projects
      const items = oldItems.map((v) => (v.id === data.id ? data : v))
      queryClient.setQueryData('projects', () => items)
      return { oldItems }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries('projects')
      const cacheKey = ['project', { id: data.id }]
      queryClient.invalidateQueries(cacheKey)
    },
    onError: (error, _variables, context) => {
      queryClient.setQueryData('projects', context.oldItems)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useDeleteProject() {
  const queryClient = useQueryClient()
  const mutator = async (data) => ProjectService.destroy(data.id)
  return useMutation(mutator, {
    onMutate: async (data) => {
      await queryClient.cancelQueries('projects')
      const cacheKey = ['project', { id: data.id }]
      queryClient.invalidateQueries(cacheKey)
      const oldItems = queryClient.getQueryData('projects')
      if (!oldItems) return { oldItems }
      // optimistic update for projects
      const items = oldItems.filter((v) => v.id !== data.id)
      queryClient.setQueryData('projects', () => items)
      return { oldItems }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries('projects')
    },
    onError: (error, _variables, context) => {
      queryClient.setQueryData('projects', context.oldItems)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useUpdateProjectVisibility() {
  const queryClient = useQueryClient()
  const mutator = async ({ id, visibility }) => {
    const {
      data: { project },
    } = await ProjectService.updateVisibility({ id, visibility })
    return project
  }
  return useMutation(mutator, {
    onMutate: async (variables) => {
      const cacheKey = ['project', { id: variables.id }]
      const oldItem = queryClient.getQueryData(cacheKey)
      if (!oldItem) return { oldItem }
      // optimistic update for projects
      queryClient.setQueryData(cacheKey, () => ({ ...oldItem, visibility: variables.visibility }))
      return { oldItem }
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries('projects')
      const cacheKey = ['project', { id: variables.id }]
      queryClient.invalidateQueries(cacheKey)
    },
    onError: (error, variables, context) => {
      const cacheKey = ['project', { id: variables.id }]
      queryClient.setQueryData(cacheKey, context.oldItem)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useTransferProject() {
  const queryClient = useQueryClient()
  const mutator = async ({ id, targetMembershipId }) => {
    await ProjectService.transferProject(id, targetMembershipId)
  }
  return useMutation(mutator, {
    // onMutate: async (variables) => {
    //   await queryClient.cancelQueries('projects')
    //   const cacheKey = ['project', { id: variables.id }]
    //   const oldItem = queryClient.getQueryData(cacheKey)
    //   if (!oldItem) return { oldItem }
    //   // optimistic update for projects
    //   queryClient.setQueryData(cacheKey, () => ({ ...oldItem, visibility: variables.visibility }))
    //   return { oldItem }
    // },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries('projects')
      const cacheKey = ['project', { id: variables.id }]
      queryClient.invalidateQueries(cacheKey)
    },
    onError: (error) => {
      // const cacheKey = ['project', { id: variables.id }]
      // queryClient.setQueryData(cacheKey, context.oldItem)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useAddMembers(id, members) {
  const queryClient = useQueryClient()
  const mutator = async ({ id, members }) => {
    const {
      data: { members: added },
    } = await ProjectService.addMembers(id, members)
    return added
  }
  return useMutation(mutator, {
    // onMutate: async (variables) => {
    //   await queryClient.cancelQueries('projects')
    //   const cacheKey = ['project', { id: variables.id }]
    //   const oldItem = queryClient.getQueryData(cacheKey)
    //   if (!oldItem) return { oldItem }
    //   // optimistic update for projects
    //   queryClient.setQueryData(cacheKey, () => ({ ...oldItem, visibility: variables.visibility }))
    //   return { oldItem }
    // },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries('projects')
      const cacheKey = ['project', { id: variables.id }]
      queryClient.invalidateQueries(cacheKey)
    },
    onError: (error) => {
      // const cacheKey = ['project', { id: variables.id }]
      // queryClient.setQueryData(cacheKey, context.oldItem)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useRemoveMember() {
  const queryClient = useQueryClient()
  const mutator = async ({ id, membershipId }) => {
    await ProjectService.removeMember(id, membershipId)
  }
  return useMutation(mutator, {
    // onMutate: async (variables) => {
    //   await queryClient.cancelQueries('projects')
    //   const cacheKey = ['project', { id: variables.id }]
    //   const oldItem = queryClient.getQueryData(cacheKey)
    //   if (!oldItem) return { oldItem }
    //   // optimistic update for projects
    //   queryClient.setQueryData(cacheKey, () => ({ ...oldItem, visibility: variables.visibility }))
    //   return { oldItem }
    // },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries('projects')
      const cacheKey = ['project', { id: variables.id }]
      queryClient.invalidateQueries(cacheKey)
      notifyInfo('Member successfully removed from the project')
    },
    onError: (error) => {
      // const cacheKey = ['project', { id: variables.id }]
      // queryClient.setQueryData(cacheKey, context.oldItem)
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

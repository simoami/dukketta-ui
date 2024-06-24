import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query'
import { ProjectService } from '@/core/services'
import { notifyInfo, notifyError } from '@/components/Notifications'
import { extractError } from '@/core/helpers/common'
import { Project } from '../types'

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
    // useErrorBoundary: true,
    // retry: false,
    // refetchIntervalInBackground: false,
    // refetchInterval: REFRESH_INTERVAL,
  })
}

export function useProject(id: string, options: any) {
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
  })
}

export function useProjectByFlowId(flowId: string, options: any) {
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
  })
}

export function useCreateProject() {
  const queryClient = useQueryClient()
  const mutator = async (data: Partial<Project>) => {
    const {
      data: { project },
    } = await ProjectService.create(data)
    return project
  }
  return useMutation<Project, Error, any, { oldItems: any }>(mutator, {
    onMutate: async (data) => {
      await queryClient.cancelQueries(['projects'])
      const oldItems = queryClient.getQueryData<Project[]>(['projects'])
      if (!oldItems) return { oldItems }
      // optimistic update for projects
      // order reflects reverse sorting direction on front page
      const items = [{ ...data, id: 'dynamic', projectMemberships: [] }, ...oldItems]
      queryClient.setQueryData(['projects'], () => items)
      // optimistic update for current project
      return { oldItems }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(['projects'])
      const cacheKey = ['project', { id: data.id }]
      queryClient.setQueryData(cacheKey, data)
    },
    onError: (error, _variables, context: any) => {
      queryClient.setQueryData(['projects'], context.oldItems)
      notifyError(extractError(error))
      throw extractError(error)
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient()
  const mutator = async (data: Partial<Project>) => {
    const {
      data: { project },
    } = await ProjectService.update(data.id!, data)
    return project
  }
  return useMutation<Project, Error, any, { oldItems: any }>(mutator, {
    onMutate: async (data) => {
      await queryClient.cancelQueries(['projects'])
      const oldItems = queryClient.getQueryData<Project[]>(['projects'])
      if (!oldItems) return { oldItems }
      // optimistic update for projects
      const items = oldItems.map((v) => (v.id === data.id ? data : v))
      queryClient.setQueryData(['projects'], () => items)
      return { oldItems }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(['projects'])
      const cacheKey = ['project', { id: data.id }]
      queryClient.invalidateQueries(cacheKey)
    },
    onError: (error, _variables, context: any) => {
      queryClient.setQueryData(['projects'], context.oldItems)
      notifyError(extractError(error))
      throw extractError(error)
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient()
  const mutator = async (data: Partial<Project>): Promise<any> => {
    await ProjectService.destroy(data.id!)
  }
  return useMutation<Project, Error, any, { oldItems: any }>(mutator, {
    onMutate: async (data) => {
      await queryClient.cancelQueries(['projects'])
      const cacheKey = ['project', { id: data.id }]
      queryClient.invalidateQueries(cacheKey)
      const oldItems = queryClient.getQueryData<Project[]>(['projects'])
      if (!oldItems) return { oldItems }
      // optimistic update for projects
      const items = oldItems.filter((v) => v.id !== data.id)
      queryClient.setQueryData(['projects'], () => items)
      return { oldItems }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['projects'])
    },
    onError: (error: Error, _variables, context: any) => {
      queryClient.setQueryData(['projects'], context.oldItems)
      notifyError(extractError(error))
      throw extractError(error)
    },
  });
}

export function useUpdateProjectVisibility() {
  const queryClient = useQueryClient()
  const mutator = async ({
    id,
    visibility,
  }: {
    id: string
    visibility: boolean
  }): Promise<Project> => {
    const {
      data: { project },
    } = await ProjectService.updateVisibility(id, visibility)
    return project
  }
  return useMutation(mutator, {
    onMutate: async (variables) => {
      const cacheKey = ['project', { id: variables.id }]
      const oldItem = queryClient.getQueryData<Project>(cacheKey)
      if (!oldItem) return { oldItem }
      // optimistic update for projects
      queryClient.setQueryData(cacheKey, () => ({ ...oldItem, visibility: variables.visibility }))
      return { oldItem }
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries(['projects'])
      const cacheKey = ['project', { id: variables.id }]
      queryClient.invalidateQueries(cacheKey)
    },
    onError: (error: Error, variables, context: any) => {
      const cacheKey = ['project', { id: variables.id }]
      queryClient.setQueryData(cacheKey, context.oldItem)
      notifyError(extractError(error))
      throw extractError(error)
    },
  });
}

export function useTransferProject() {
  const queryClient = useQueryClient()
  const mutator = async ({
    id,
    targetMembershipId,
  }: {
    id: string
    targetMembershipId: string
  }) => {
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
      queryClient.invalidateQueries(['projects'])
      const cacheKey = ['project', { id: variables.id }]
      queryClient.invalidateQueries(cacheKey)
    },
    onError: (error: Error) => {
      // const cacheKey = ['project', { id: variables.id }]
      // queryClient.setQueryData(cacheKey, context.oldItem)
      notifyError(extractError(error))
      throw extractError(error)
    },
  });
}

export function useAddMembers() {
  const queryClient = useQueryClient()
  const mutator = async ({ id, members }: { id: string; members: any[] }) => {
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
      queryClient.invalidateQueries(['projects'])
      const cacheKey = ['project', { id: variables.id }]
      queryClient.invalidateQueries(cacheKey)
    },
    onError: (error: Error) => {
      // const cacheKey = ['project', { id: variables.id }]
      // queryClient.setQueryData(cacheKey, context.oldItem)
      notifyError(extractError(error))
      throw extractError(error)
    },
  });
}

export function useRemoveMember() {
  const queryClient = useQueryClient()
  const mutator = async ({ id, membershipId }: { id: string; membershipId: string }) => {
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
      queryClient.invalidateQueries(['projects'])
      const cacheKey = ['project', { id: variables.id }]
      queryClient.invalidateQueries(cacheKey)
      notifyInfo('Member successfully removed from the project')
    },
    onError: (error: Error) => {
      // const cacheKey = ['project', { id: variables.id }]
      // queryClient.setQueryData(cacheKey, context.oldItem)
      notifyError(extractError(error))
      throw extractError(error)
    },
  });
}

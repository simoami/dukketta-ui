import {
  QueryFunction,
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from '@tanstack/react-query'
import { UserService } from '@/core/services'
import { extractError } from '@/core/helpers/common'
import { notifyInfo, notifyError } from '@/components/Notifications'
import { Email, User } from '@/core/types'
import { AxiosRequestConfig } from 'axios'

export const PROFILE_CACHE_KEY = ['users', { id: 'me' }]

export function useProfile(config?: UseQueryOptions<User>) {
  const cacheKey = PROFILE_CACHE_KEY
  const query: QueryFunction<User> = async ({ signal }) => {
    try {
      const {
        data: { user },
      } = await UserService.getById('me', { signal })
      return user
    } catch (err) {
      notifyError(extractError(err))
      return Promise.reject(err)
    }
  }
  return useQuery<User>(cacheKey, query, config)
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  const mutator = async (data: Partial<User>) => {
    await UserService.updateById('me', data)
  }
  return useMutation(mutator, {
    onSuccess: () => {
      queryClient.invalidateQueries(PROFILE_CACHE_KEY)
      notifyInfo('Profile successfully updated')
    },
    onError: (error: Error) => {
      notifyError(extractError(error))
      throw error
    },
  })
}

export function useEmails(userId: string) {
  const cacheKey = ['users', { id: userId || undefined }, 'emails']
  const query = async () => {
    try {
      const {
        data: { emails },
      } = await UserService.getEmails(userId)
      return emails
    } catch (err) {
      notifyError(extractError(err))
      throw extractError(err)
    }
  }
  return useQuery<Email[]>(cacheKey, query, {
    enabled: !!userId,
  })
}

export function useEmail(userId: string, emailId: string) {
  const cacheKey = ['users', { id: userId || undefined }, 'emails', emailId]
  const query = async () => {
    try {
      const {
        data: { email },
      } = await UserService.getEmail(userId, emailId)

      return email
    } catch (err) {
      notifyError(extractError(err))
      throw extractError(err)
    }
  }
  return useQuery<Email>(cacheKey, query, {
    enabled: !!(userId && emailId),
  })
}

export function useCreateEmail(userId: string) {
  const queryClient = useQueryClient()
  const mutator = async (data: Partial<Email>) => {
    const {
      data: { email },
    } = await UserService.addEmail(userId, data)
    return email
  }
  return useMutation(mutator, {
    onSuccess: () => {
      queryClient.invalidateQueries(['users', { id: userId }, 'emails'])
      notifyInfo('Email successfully added')
    },
    onError: (error: Error) => {
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

export function useDeleteEmail(userId: string) {
  const queryClient = useQueryClient()
  const mutator = async (data: string) => UserService.deleteEmail(userId, data)
  return useMutation(mutator, {
    onSuccess: (data) => {
      queryClient.invalidateQueries(['users', { id: userId }, 'emails'])
      notifyInfo('Email successfully removed')
    },
    onError: (error: Error) => {
      notifyError(extractError(error))
      throw extractError(error)
    },
  })
}

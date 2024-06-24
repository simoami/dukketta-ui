import { notifyError, notifyInfo } from '@/components/Notifications'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useState } from 'react'
import { useAuthContext } from '../contexts'
import { extractError } from '../helpers/common'
import { AuthService } from '../services'
import { User } from '../types'
import { PROFILE_CACHE_KEY, useProfile } from './users'

// const register = async (name: string) => {
//   await AuthService.register({ name })
// }

// const queryClient = useQueryClient()
//   const mutation = useMutation(register, {
//     onSuccess: async () => {
//       await queryClient.invalidateQueries(PROFILE_CACHE_KEY)
//     },
//   })

//   // const register = useCallback((name: string) => mutation.mutateAsync(name), [mutation])

export const useAuth = () => {
  const { loggedIn } = useAuthContext()
  const login = useLogin()
  const login2FA = useLoginWith2FA()
  const logout = useLogout()
  const recoverPassword = useRecoverPassword()
  const resetPassword = useResetPassword()

  const profile = useProfile({
    enabled: loggedIn,
  })

  return {
    profile,
    loggedIn,
    login,
    login2FA,
    logout,
    recoverPassword,
    resetPassword,
  }
}

const useLogin = async () => {
  const { setLoggedIn } = useAuthContext()
  const queryClient = useQueryClient()
  const mutator = async (params: { email: string; password: string }) => {
    const { data } = await AuthService.loginWithEmailPassword(params.email, params.password)
    return data
  }
  return useMutation(mutator, {
    onSuccess: async (user) => {
      if (user) {
        setLoggedIn(true) // or queryClient.setQueryData("auth", { loggedIn: true });
        await queryClient.invalidateQueries(PROFILE_CACHE_KEY)
      }
    },
    // onError: () => {
    //   no need to scream a login failure, they are a normal part of the login flow
    //   TODO: except for a non 401 error. i.e. server down or internal server error
    // },
  })
}

const useLoginWith2FA = async () => {
  const { setLoggedIn } = useAuthContext()
  const queryClient = useQueryClient()
  const mutator = async (params: { code: string; token: string }) => {
    const { data } = await AuthService.loginWith2FA(params.code, params.token)
    return data
  }
  return useMutation(mutator, {
    onSuccess: async (user) => {
      if (user) {
        setLoggedIn(true) // or queryClient.setQueryData("auth", { loggedIn: true });
        await queryClient.invalidateQueries(PROFILE_CACHE_KEY)
      }
    },
    // onError: () => {
    //   no need to scream a login failure, they are a normal part of the login flow
    //   TODO: except for a non 401 error. i.e. server down or internal server error
    // },
  })
}

const useLogout = () => {
  const { setLoggedIn } = useAuthContext()
  const queryClient = useQueryClient()
  const mutator = async (params: { redirect: boolean }) => {
    await AuthService.logout()
  }
  return useMutation(mutator, {
    onSettled: async (_data, _error, variables) => {
      setLoggedIn(false) // or queryClient.setQueryData("auth", { loggedIn: false });
      await queryClient.invalidateQueries(PROFILE_CACHE_KEY)
      if (variables?.redirect) {
        const redirectUrl = import.meta.env.VITE_PUBLIC_URL.replace('/{subdomain}', '/auth/login')
        window.location.replace(redirectUrl)
      }
    },
  })
}

type RegisterParams = Partial<Omit<User, 'id' | 'twoFactorEnabled'>>
export function useRegister() {
  const queryClient = useQueryClient()
  const mutator = async (params: RegisterParams) => {
    const { data } = await AuthService.register(params)
    return data
  }
  return useMutation(mutator, {
    onSuccess: () => {
      queryClient.invalidateQueries(PROFILE_CACHE_KEY)
    },
    onError: (error: Error) => {
      notifyError(extractError(error))
      throw error
    },
  })
}

// const requireLogin = () => {
//   notifyWarning('Your session expired. Please log back in to resume your session.')
//   this.logout()
// }

export function useRecoverPassword() {
  const queryClient = useQueryClient()
  const mutator = async (params: { email: string }) => {
    const { data } = await AuthService.recoverPassword(params.email)
    return data
  }
  return useMutation(mutator, {
    onSuccess: () => {
      queryClient.invalidateQueries(PROFILE_CACHE_KEY)
    },
    onError: (error: Error) => {
      notifyError(extractError(error))
      throw error
    },
  })
}

export function useResetPassword() {
  const queryClient = useQueryClient()
  const mutator = async (params: { password: string; token: string }) => {
    const { data } = await AuthService.resetPassword(params.password, params.token)
    return data
  }
  return useMutation(mutator, {
    onSuccess: () => {
      queryClient.invalidateQueries(PROFILE_CACHE_KEY)
    },
    onError: (error: Error) => {
      notifyError(extractError(error))
      throw error
    },
  })
}

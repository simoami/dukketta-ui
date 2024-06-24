import { QueryClient } from '@tanstack/react-query'
import { AxiosError } from 'axios'

const MAX_RETRY_COUNT = 3

export enum StatusCodes {
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  BAD_REQUEST = 400,
  UNPROCESSABLE_ENTITY = 422,
}

const handleApiRetry = (failureCount: number, error: unknown) => {
  // do not retry if the request was not authorized
  // the user is probably not signed in
  if (error instanceof AxiosError && Object.values(StatusCodes).includes(error.response!.status)) {
    return false
  }
  return failureCount < MAX_RETRY_COUNT
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 20,
      refetchOnWindowFocus: false,
      retry: handleApiRetry,
    },
  },
})

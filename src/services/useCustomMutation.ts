// src/hooks/useCustomMutation.ts
import {
  useMutation,
  type UseMutationOptions,
  type UseMutationResult,
} from '@tanstack/react-query'
import {type AxiosError} from 'axios'

// Define a generic mutation function type
type MutationFn<TData, TVariables> = (variables: TVariables) => Promise<TData>

/**
 * A custom wrapper for useMutation with sensible defaults and type safety.
 *
 * @param mutationFn - The async function performing the mutation
 * @param options - Optional TanStack Query mutation options (onSuccess, onError, etc.)
 */
export function useCustomMutation<TData = unknown, TVariables = void>(
  mutationFn: MutationFn<TData, TVariables>,
  options?: UseMutationOptions<TData, AxiosError, TVariables>,
): UseMutationResult<TData, AxiosError, TVariables> {
  return useMutation<TData, AxiosError, TVariables>({
    mutationFn,
    onError: error => {
      console.error('Mutation failed:', error.message)
      options?.onError?.(error, undefined as any, undefined as any)
    },
    onSuccess: (data, variables, context) => {
      console.log('Mutation successful:', data)
      options?.onSuccess?.(data, variables, context)
    },
    ...options,
  })
}

import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { pollsService } from './service'
import type { CreatePollPayload, CastVotePayload } from './types'

export const pollKeys = {
  all: ['polls'] as const,
  lists: () => [...pollKeys.all, 'list'] as const,
  details: () => [...pollKeys.all, 'detail'] as const,
  detail: (id: string) => [...pollKeys.details(), id] as const,
  results: () => [...pollKeys.all, 'results'] as const,
  result: (id: string) => [...pollKeys.results(), id] as const,
}

export function usePolls() {
  return useQuery({
    queryKey: pollKeys.lists(),
    queryFn: () => pollsService.list().then((res) => res.data),
  })
}

export function usePoll(id: string) {
  return useQuery({
    queryKey: pollKeys.detail(id),
    queryFn: () => pollsService.get(id).then((res) => res.data),
    enabled: !!id,
  })
}

export function usePollResults(id: string) {
  return useQuery({
    queryKey: pollKeys.result(id),
    queryFn: () => pollsService.results(id).then((res) => res.data),
    enabled: !!id,
  })
}

export function useCreatePoll() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreatePollPayload) =>
      pollsService.create(payload).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: pollKeys.lists() })
    },
  })
}

export function useCastVote(pollId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CastVotePayload) =>
      pollsService.vote(pollId, payload).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: pollKeys.result(pollId) })
      queryClient.invalidateQueries({ queryKey: pollKeys.detail(pollId) })
    },
  })
}

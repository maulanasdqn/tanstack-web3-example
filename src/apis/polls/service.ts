import { apiClient } from '@/libs/axios'
import type { SingleResponse, ListResponse } from '../types'
import type {
  Poll,
  Vote,
  VoteResults,
  CreatePollPayload,
  CastVotePayload,
} from './types'

const BASE = '/polls'

export const pollsService = {
  list: () => apiClient.get<ListResponse<Poll>>(BASE),

  get: (id: string) => apiClient.get<SingleResponse<Poll>>(`${BASE}/${id}`),

  create: (payload: CreatePollPayload) =>
    apiClient.post<SingleResponse<Poll>>(BASE, payload),

  vote: (pollId: string, payload: CastVotePayload) =>
    apiClient.post<SingleResponse<Vote>>(`${BASE}/${pollId}/vote`, payload),

  results: (pollId: string) =>
    apiClient.get<SingleResponse<VoteResults>>(`${BASE}/${pollId}/results`),
}

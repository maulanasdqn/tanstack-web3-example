export type PollOption = {
  index: number
  text: string
}

export type Poll = {
  id: string
  title: string
  options: PollOption[]
  created_at: string
}

export type Vote = {
  poll_id: string
  option_index: number
  voter_pubkey: string
  transaction_signature: string
}

export type OptionResult = {
  index: number
  text: string
  votes: number
  percentage: number
}

export type VoteResults = {
  poll: Poll
  results: OptionResult[]
  total_votes: number
}

export type CreatePollPayload = {
  title: string
  options: string[]
}

export type CastVotePayload = {
  option_index: number
  voter_pubkey: string
}

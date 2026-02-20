import { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { usePoll, useCastVote } from '@/apis/polls'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { WalletButton } from '@/components/ui/wallet-button'

type VoteFormProps = {
  pollId: string
  onSuccess?: () => void
}

export function VoteForm({ pollId, onSuccess }: VoteFormProps) {
  const { publicKey, connected } = useWallet()
  const { data: pollData, isLoading } = usePoll(pollId)
  const castVote = useCastVote(pollId)
  const [selected, setSelected] = useState<number | null>(null)

  if (isLoading) {
    return <div className="text-gray-500">Loading poll...</div>
  }

  if (!pollData) {
    return <div className="text-red-500">Poll not found</div>
  }

  const poll = pollData.data

  const handleVote = () => {
    if (selected === null || !publicKey) return
    castVote.mutate(
      { option_index: selected, voter_pubkey: publicKey.toBase58() },
      { onSuccess }
    )
  }

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4">{poll.title}</h2>

      {!connected ? (
        <div className="space-y-4">
          <p className="text-gray-600">Connect your wallet to vote</p>
          <WalletButton />
        </div>
      ) : (
        <>
          <div className="space-y-2 mb-4">
            {poll.options.map((option) => (
              <label
                key={option.index}
                className={`flex items-center p-3 border rounded-md cursor-pointer
                  transition-colors hover:bg-gray-50
                  ${selected === option.index ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}
              >
                <input
                  type="radio"
                  name="vote"
                  value={option.index}
                  checked={selected === option.index}
                  onChange={() => setSelected(option.index)}
                  className="mr-3"
                />
                {option.text}
              </label>
            ))}
          </div>
          <Button
            onClick={handleVote}
            disabled={selected === null}
            isLoading={castVote.isPending}
          >
            Cast Vote
          </Button>
          {castVote.isSuccess && (
            <p className="text-green-600 mt-2">
              Vote recorded! TX: {castVote.data.data.transaction_signature.slice(0, 20)}...
            </p>
          )}
          {castVote.isError && (
            <p className="text-red-500 mt-2">{castVote.error.message}</p>
          )}
        </>
      )}
    </Card>
  )
}

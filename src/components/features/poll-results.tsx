import { usePollResults } from '@/apis/polls'
import { Card } from '@/components/ui/card'
import { ProgressBar } from '@/components/ui/progress-bar'

type PollResultsProps = {
  pollId: string
}

export function PollResults({ pollId }: PollResultsProps) {
  const { data, isLoading, error } = usePollResults(pollId)

  if (isLoading) {
    return <div className="text-gray-500">Loading results...</div>
  }

  if (error) {
    return <div className="text-red-500">Error: {error.message}</div>
  }

  if (!data) {
    return <div className="text-gray-500">No results found</div>
  }

  const results = data.data

  return (
    <Card>
      <h2 className="text-xl font-bold mb-2">{results.poll.title}</h2>
      <p className="text-gray-500 mb-4">Total votes: {results.total_votes}</p>
      <div className="space-y-4">
        {results.results.map((result) => (
          <div key={result.index}>
            <ProgressBar percentage={result.percentage} label={result.text} />
            <p className="text-sm text-gray-500 mt-1">{result.votes} votes</p>
          </div>
        ))}
      </div>
    </Card>
  )
}

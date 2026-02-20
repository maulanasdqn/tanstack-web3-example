import { usePolls } from '@/apis/polls'
import { PollCard } from './poll-card'

export function PollList() {
  const { data, isLoading, error } = usePolls()

  if (isLoading) {
    return <div className="text-gray-500">Loading polls...</div>
  }

  if (error) {
    return <div className="text-red-500">Error: {error.message}</div>
  }

  if (!data?.data.length) {
    return <div className="text-gray-500">No polls found. Create one!</div>
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {data.data.map((poll) => (
        <PollCard key={poll.id} poll={poll} />
      ))}
    </div>
  )
}

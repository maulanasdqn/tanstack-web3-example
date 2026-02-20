import { Link } from '@tanstack/react-router'
import { Card } from '@/components/ui/card'
import type { Poll } from '@/apis/polls'

type PollCardProps = {
  poll: Poll
}

export function PollCard({ poll }: PollCardProps) {
  return (
    <Card>
      <h3 className="text-lg font-semibold mb-2">{poll.title}</h3>
      <p className="text-gray-500 text-sm mb-4">
        {poll.options.length} options
      </p>
      <div className="flex gap-4">
        <Link
          to="/polls/$pollId"
          params={{ pollId: poll.id }}
          className="text-blue-600 hover:underline"
        >
          View Details
        </Link>
        <Link
          to="/polls/$pollId/vote"
          params={{ pollId: poll.id }}
          className="text-green-600 hover:underline"
        >
          Vote
        </Link>
      </div>
    </Card>
  )
}

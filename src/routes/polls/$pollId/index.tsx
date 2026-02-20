import { createFileRoute, Link } from '@tanstack/react-router'
import { PollResults } from '@/components/features/poll-results'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/polls/$pollId/')({
  component: PollDetailPage,
})

function PollDetailPage() {
  const { pollId } = Route.useParams()

  return (
    <div className="max-w-2xl mx-auto">
      <Link to="/" className="text-blue-600 hover:underline mb-4 block">
        ← Back to Polls
      </Link>
      <div className="space-y-6">
        <PollResults pollId={pollId} />
        <Link to="/polls/$pollId/vote" params={{ pollId }}>
          <Button>Vote on this Poll</Button>
        </Link>
      </div>
    </div>
  )
}

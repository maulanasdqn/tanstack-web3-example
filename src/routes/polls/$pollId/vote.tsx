import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { VoteForm } from '@/components/features/vote-form'

export const Route = createFileRoute('/polls/$pollId/vote')({
  component: VotePage,
})

function VotePage() {
  const { pollId } = Route.useParams()
  const navigate = useNavigate()

  const handleSuccess = () => {
    navigate({ to: '/polls/$pollId', params: { pollId } })
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link to="/" className="text-blue-600 hover:underline mb-4 block">
        ← Back to Polls
      </Link>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Cast Your Vote</h1>
      <VoteForm pollId={pollId} onSuccess={handleSuccess} />
    </div>
  )
}

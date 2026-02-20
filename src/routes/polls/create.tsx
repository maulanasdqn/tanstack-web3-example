import { createFileRoute, Link } from '@tanstack/react-router'
import { CreatePollForm } from '@/components/features/create-poll-form'

export const Route = createFileRoute('/polls/create')({
  component: CreatePollPage,
})

function CreatePollPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <Link to="/" className="text-blue-600 hover:underline mb-4 block">
        ← Back to Polls
      </Link>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Create a New Poll</h1>
      <CreatePollForm />
    </div>
  )
}

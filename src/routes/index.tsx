import { createFileRoute, Link } from '@tanstack/react-router'
import { PollList } from '@/components/features/poll-list'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Voting Polls</h1>
        <Link to="/polls/create">
          <Button>Create Poll</Button>
        </Link>
      </div>
      <PollList />
    </div>
  )
}

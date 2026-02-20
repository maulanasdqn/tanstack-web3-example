import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useCreatePoll } from '@/apis/polls'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'

export function CreatePollForm() {
  const navigate = useNavigate()
  const createPoll = useCreatePoll()
  const [title, setTitle] = useState('')
  const [options, setOptions] = useState(['', ''])

  const addOption = () => setOptions([...options, ''])

  const updateOption = (index: number, value: string) => {
    const updated = [...options]
    updated[index] = value
    setOptions(updated)
  }

  const removeOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const validOptions = options.filter((o) => o.trim())
    if (!title.trim() || validOptions.length < 2) return

    createPoll.mutate(
      { title: title.trim(), options: validOptions },
      {
        onSuccess: (res) => {
          navigate({ to: '/polls/$pollId', params: { pollId: res.data.id } })
        },
      }
    )
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Poll Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What should we vote on?"
          required
        />
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Options</label>
          {options.map((option, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={option}
                onChange={(e) => updateOption(index, e.target.value)}
                placeholder={`Option ${index + 1}`}
                className="flex-1"
              />
              {options.length > 2 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => removeOption(index)}
                >
                  Remove
                </Button>
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="secondary" onClick={addOption}>
            Add Option
          </Button>
          <Button type="submit" isLoading={createPoll.isPending}>
            Create Poll
          </Button>
        </div>
        {createPoll.isError && (
          <p className="text-red-500">{createPoll.error.message}</p>
        )}
      </form>
    </Card>
  )
}

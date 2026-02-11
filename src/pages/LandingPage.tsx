import { Link } from 'react-router-dom'
import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/Button'
import { Paperclip, Mic, Send } from 'lucide-react'
import { useState } from 'react'

export function LandingPage() {
  const [chatInput, setChatInput] = useState('')

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <header className="border-b border-neutral-200/80 bg-white shadow-soft">
        <div className="container-default flex h-14 items-center justify-end">
          <Link to="/login">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
          </Link>
          <Link to="/create-account" className="ml-2">
            <Button variant="primary" size="sm">
              Sign up
            </Button>
          </Link>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center container-tight py-12 px-4">
        <Logo size="lg" showTagline className="text-center mb-2" />
        <p className="text-neutral-600 text-lg text-center max-w-md mt-4">
          Financial advice that adapts to you, not the other way around.
        </p>
        <div className="w-full max-w-xl mt-10">
          <div className="flex gap-2 rounded-2xl border border-neutral-200 bg-white p-2 shadow-soft focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-400">
            <button
              type="button"
              className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100"
              aria-label="Attach file"
            >
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Let's talk about finances!"
              className="flex-1 min-w-0 px-3 py-2 bg-transparent text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
              aria-label="Chat input"
            />
            <button
              type="button"
              className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100"
              aria-label="Voice input"
            >
              <Mic className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="p-2 rounded-lg text-primary-600 hover:bg-primary-50"
              aria-label="Send"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-sm text-neutral-500 mt-3 text-center">
            Try a question above, or <Link to="/create-account" className="text-primary-600 hover:underline">sign up</Link> to save your progress and get personalized tips.
          </p>
        </div>
      </main>
    </div>
  )
}

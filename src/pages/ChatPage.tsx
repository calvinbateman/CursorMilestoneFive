import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { suggestedPrompts } from '@/data/mockData'
import { Paperclip, Mic, Send } from 'lucide-react'
import { cn } from '@/lib/utils'

type Message = { role: 'user' | 'assistant'; text: string }

export function ChatPage() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)

  const sendMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }])
    setInput('')
    setIsTyping(true)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: "This is a demo—no AI is running. In the full app you'd get personalized, jargon-free advice here. No question is too \"dumb\"; we're here to help at any level.",
        },
      ])
      setIsTyping(false)
    }, 800)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] min-h-[400px]">
      <div className="mb-4">
        <h1 className="page-heading">Chat</h1>
        <p className="page-subheading">Ask anything about your finances—plain English, no judgment.</p>
      </div>

      <Card className="flex-1 flex flex-col min-h-0 p-0">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="space-y-3 pt-4">
              <p className="text-sm text-neutral-600">Suggested prompts to get started:</p>
              <div className="flex flex-wrap gap-2">
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="text-left px-4 py-2.5 rounded-xl border border-neutral-200 bg-neutral-50/80 hover:bg-primary-50 hover:border-primary-200 text-sm text-neutral-700 hover:text-primary-800 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
              <p className="text-xs text-neutral-500 mt-2">
                All questions are welcome—we keep it simple and never judge.
              </p>
            </div>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={cn(
                'max-w-[85%] rounded-2xl px-4 py-2.5',
                m.role === 'user'
                  ? 'ml-auto bg-primary-600 text-white'
                  : 'mr-auto bg-neutral-100 text-neutral-800'
              )}
            >
              <p className="text-sm whitespace-pre-wrap">{m.text}</p>
            </div>
          ))}
          {isTyping && (
            <div className="mr-auto max-w-[85%] rounded-2xl px-4 py-2.5 bg-neutral-100 text-neutral-500 text-sm">
              Thinking...
            </div>
          )}
        </div>
        <form onSubmit={handleSubmit} className="p-4 border-t border-neutral-200">
          <div className="flex gap-2 rounded-xl border border-neutral-200 bg-white p-2 focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-400">
            <button
              type="button"
              className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100"
              aria-label="Attach file"
            >
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Let's talk about finances!"
              className="flex-1 min-w-0 px-3 py-2 bg-transparent text-neutral-900 placeholder:text-neutral-400 focus:outline-none text-sm"
              aria-label="Message"
            />
            <button
              type="button"
              className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100"
              aria-label="Voice input"
            >
              <Mic className="w-5 h-5" />
            </button>
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 rounded-lg text-primary-600 hover:bg-primary-50 disabled:opacity-40 disabled:pointer-events-none"
              aria-label="Send"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </Card>
    </div>
  )
}

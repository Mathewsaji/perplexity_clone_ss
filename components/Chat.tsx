"use client"
import React, { useEffect, useRef, useState } from 'react'

type Message = {
  id: string
  role: 'user' | 'assistant'
  text: string
  status?: 'loading' | 'done'
  sources?: string[]
}

const STREAM_ENDPOINT = 'https://mock-askperplexity.piyushhhxyz.deno.net'

function uid() {
  return Math.random().toString(36).slice(2, 9)
}

export default function Chat({ defaultQuestion = '' }: { defaultQuestion?: string }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState(defaultQuestion)
  const [isStreaming, setIsStreaming] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const messageRefs = useRef(new Map<string, HTMLDivElement>())

  useEffect(() => {
    if (defaultQuestion) {
      handleSend(defaultQuestion)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    // default auto-scroll to bottom when messages change
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: containerRef.current.scrollHeight, behavior: 'smooth' })
    }
  }, [messages])

  async function handleSend(q?: string) {
    const question = q ?? input.trim()
    if (!question) return

    const userMsg: Message = { id: uid(), role: 'user', text: question }
    const assistantMsg: Message = { id: uid(), role: 'assistant', text: '', status: 'loading', sources: [] }

    setMessages((m) => [...m, userMsg, assistantMsg])
    setInput('')
    setIsStreaming(true)

    // After adding user message, move it to top of the visible area inside the scroll container
    requestAnimationFrame(() => {
      const el = messageRefs.current.get(userMsg.id)
      if (el && containerRef.current) {
        const top = el.offsetTop
        containerRef.current.scrollTo({ top, behavior: 'smooth' })
      }
    })

    try {
      const res = await fetch(STREAM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      })

      if (!res.body) throw new Error('No streaming body from server')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let done = false
      let buffer = ''

      // plan updates state for the current assistant message
      let planStage = 0
      const planTexts = ['Searching...', 'Finding results...', 'Crawling sources...']

      const planTimer = setInterval(() => {
        planStage++
        setMessages((prev) =>
          prev.map((m) => (m.role === 'assistant' && m.status === 'loading' ? { ...m, text: m.text } : m))
        )
        if (planStage >= planTexts.length) {
          clearInterval(planTimer)
        }
      }, 900)

      while (!done) {
        const { value, done: readerDone } = await reader.read()
        if (readerDone) {
          done = true
          break
        }
        const chunk = decoder.decode(value)
        buffer += chunk

        // append chunk piece-by-piece for streaming effect
        const pieces = chunk.split(/(\s+)/)
        for (let i = 0; i < pieces.length; i++) {
          const piece = pieces[i]
          setMessages((prev) =>
            prev.map((m) => {
              if (m.role === 'assistant' && m.status === 'loading') {
                return { ...m, text: m.text + piece }
              }
              return m
            })
          )
          // small delay to make streaming feel natural
          await new Promise((r) => setTimeout(r, 16))
        }
      }

      // extract URLs as sources
      const text = buffer
      const urlRegex = /https?:\/\/[\w\-./?=&#%]+/g
      const urls = Array.from(new Set(text.match(urlRegex) || []))

      setMessages((prev) =>
        prev.map((m) => (m.role === 'assistant' && m.status === 'loading' ? { ...m, status: 'done', sources: urls } : m))
      )
      clearInterval(planTimer)
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) =>
          m.role === 'assistant' && m.status === 'loading'
            ? { ...m, text: m.text + '\n\n[Error receiving response]', status: 'done' }
            : m
        )
      )
    } finally {
      setIsStreaming(false)
    }
  }

  function handleNewChat() {
    setMessages([])
    setInput('')
    // scroll to top-left
    if (containerRef.current) containerRef.current.scrollTo({ top: 0 })
  }

  return (
    <div className="flex flex-col h-[78vh]">
      <div className="flex items-center justify-between px-4 py-3 border-b border-transparent">
        <h2 className="font-semibold text-[var(--prose,#e6eef6)]">Perplexity — Clone</h2>
        <div className="flex items-center gap-2">
          <button onClick={handleNewChat} className="text-sm text-[var(--muted)] hover:underline">New chat</button>
        </div>
      </div>

      <div ref={containerRef} className="flex-1 overflow-auto p-6 bg-[var(--panel)]">
        <div className="space-y-6 max-w-3xl mx-auto">
          {messages.map((m) => (
            <div
              key={m.id}
              ref={(el) => {
                if (el) messageRefs.current.set(m.id, el)
                else messageRefs.current.delete(m.id)
              }}
              className={m.role === 'user' ? 'text-right' : 'text-left'}
            >
              <div className={`${m.role === 'user' ? 'inline-block bg-gray-100' : 'inline-block bg-white border border-gray-200'} p-3 rounded-lg shadow-sm`}>
                {m.role === 'assistant' && m.status === 'loading' ? (
                  <div className="prose whitespace-pre-wrap">
                    {m.text}
                    <Cursor />
                    <div className="mt-2 text-xs text-[var(--muted)] opacity-80">{/* simulated plan text (visual) */}
                      {/* we show a small animated ellipsis to suggest progress */}
                      <span className="ml-2 animate-pulse">Searching • Finding results • Crawling</span>
                    </div>
                  </div>
                ) : (
                  <div className="prose whitespace-pre-wrap text-[var(--prose)]">{m.text}</div>
                )}
              </div>

              {m.role === 'assistant' && m.status === 'done' && m.sources && m.sources.length > 0 && (
                <div className="mt-2 text-xs text-[var(--muted)] transition-opacity duration-500 opacity-100">
                  <div className="font-medium text-[var(--prose)]">Sources</div>
                  <ul className="list-disc ml-5">
                    {m.sources.map((s) => (
                      <li key={s}><a className="text-[var(--accent)]" href={s} target="_blank" rel="noreferrer">{s}</a></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="border-t p-4 sticky bottom-0 bg-[var(--panel)] z-20">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend()
          }}
          className="max-w-3xl mx-auto flex items-center gap-3"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything — try: list of top 10 singers, give table"
            className={`flex-1 border border-gray-200 bg-white rounded-md px-4 py-3 focus:outline-none placeholder-[var(--muted)] text-[var(--prose)] relative z-30 ${isStreaming ? 'pointer-events-none opacity-60' : 'pointer-events-auto'}`}
            disabled={isStreaming}
          />
          <button type="submit" className="bg-[var(--accent)] text-[#062726] px-4 py-2 rounded-md" disabled={isStreaming}>
            {isStreaming ? 'Thinking…' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  )
}

function Cursor() {
  return <span className="inline-block w-1 h-5 align-bottom bg-[var(--prose)] ml-1 animate-pulse" />
}

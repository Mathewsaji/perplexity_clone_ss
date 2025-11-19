import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-5xl">
        <div className="bg-[var(--bg)] min-h-[70vh] flex flex-col items-center justify-center">
          <div className="w-full px-6">
            <div className="text-center">
              <h1 className="brand-large text-6xl mb-6">perplexity</h1>
              <p className="text-[var(--muted)] mb-8">Ask anything. Type @ for mentions.</p>

              <div className="flex justify-center">
                <form action="/chat" method="get" className="w-full max-w-3xl">
                  <div className="flex items-center gap-3 hero-search rounded-[18px] px-4 py-4">
                    <button type="submit" aria-label="Search" className="rounded-md p-2 bg-transparent">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[var(--muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
                      </svg>
                    </button>
                    <input name="q" placeholder="Ask anything. Type @ for mentions."
                      className="flex-1 bg-transparent text-lg placeholder-[var(--muted)] focus:outline-none"
                    />
                    <div className="flex items-center gap-3">
                      <button aria-label="Send" className="h-10 w-10 rounded-full bg-[var(--accent)] flex items-center justify-center"> 
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#062726" className="h-4 w-4">
                          <path d="M12 3v18M5 8v8M19 8v8" stroke="#062726" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

import '../styles/globals.css'
import React from 'react'

export const metadata = {
  title: 'Perplexity Clone',
  description: 'Streaming chat UI demo'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[var(--bg)] text-[var(--prose,#e6eef6)]">
        <div className="top-banner text-center">Meet Comet, get instant AI answers while you browse — <a className="underline font-semibold" href="#">Download now</a></div>
        <div className="flex min-h-screen">
          <aside className="sidebar flex flex-col items-center py-6">
            <div className="mb-6">
              <button aria-label="Brand" className="sidebar-btn" title="Brand">
                {/* refined placeholder brand icon (stroke-based) */}
                <svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="icon-stroke">
                  <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
                    <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />
                    <path d="M12 8v8M8 10l8 4" />
                  </g>
                </svg>
              </button>
            </div>

            <nav className="sidebar-nav flex-1 w-full items-center">
              <div className="flex flex-col items-center mt-2">
                <div className="flex flex-col items-center mb-2">
                  <button aria-label="New" className="sidebar-btn sidebar-btn--muted" title="New">
                    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="icon-stroke">
                      <path d="M12 5v14M5 12h14" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div className="sidebar-label">New</div>
                </div>

                <div className="flex flex-col items-center mb-2">
                  <button aria-label="Home" className="sidebar-btn sidebar-btn--active" title="Home">
                    <div className="rounded-md p-2 bg-[var(--panel)]">
                      <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="icon-stroke">
                        <path d="M3 11.5L12 4l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1V11.5z" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </button>
                  <div className="sidebar-label">Home</div>
                </div>

                <div className="flex flex-col items-center mb-2">
                  <button aria-label="Discover" className="sidebar-btn sidebar-btn--muted" title="Discover">
                    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="icon-stroke">
                      <path d="M3 13h4l2 7 4-14 2 7h6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div className="sidebar-label">Discover</div>
                </div>

                <div className="flex flex-col items-center mb-2">
                  <button aria-label="Spaces" className="sidebar-btn sidebar-btn--muted" title="Spaces">
                    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="icon-stroke">
                      <rect x="3" y="3" width="8" height="8" rx="1" />
                      <rect x="13" y="3" width="8" height="8" rx="1" />
                      <rect x="3" y="13" width="8" height="8" rx="1" />
                      <rect x="13" y="13" width="8" height="8" rx="1" />
                    </svg>
                  </button>
                  <div className="sidebar-label">Spaces</div>
                </div>

                <div className="flex flex-col items-center mb-2">
                  <button aria-label="Finance" className="sidebar-btn sidebar-btn--muted" title="Finance">
                    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="icon-stroke">
                      <path d="M3 17l6-6 4 4 8-8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div className="sidebar-label">Finance</div>
                </div>
              </div>
            </nav>

            <div className="mt-auto mb-4 flex flex-col items-center">
              <button aria-label="Sign In" className="sidebar-signin" title="Sign In">
                <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="8" r="3" fill="#062726" />
                  <path d="M5 20c1.5-3 6.5-4 7-4s5.5 1 7 4" fill="#062726" />
                </svg>
              </button>
              <div className="sidebar-label">Sign In</div>
            </div>
          </aside>

          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  )
}

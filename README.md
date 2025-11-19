# Perplexity AI Chat Clone (Streaming Demo)

This is a minimal demo implementing a pixel-inspired clone of Perplexity AI's chat interface with streaming responses.

Setup

1. Install dependencies:

```powershell
cd "D:\FILES\placement\sit&start"
npm install
```

2. Run dev server:

```powershell
npm run dev
```

Notes

- The app uses the streaming endpoint at `https://mock-askperplexity.piyushhhxyz.deno.net` for every user question.
- The client reads the response stream and appends text chunk-by-chunk to simulate word-by-word streaming.
- Sources are extracted by finding URLs in the final returned stream.

What to improve

- For production, add robust SSE or structured token format parsing depending on the API format.
- Add more precise animations and CSS to better match Perplexity pixel-perfectly.

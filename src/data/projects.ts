export type Project = {
  /** Two-digit index shown in the corner of the card, e.g. "01". */
  n: string
  title: string
  desc: string
  tags: string[]
}

/* Placeholder copy carried over verbatim from the prototype (fullstack-led order). */
export const projects: Project[] = [
  {
    n: '01',
    title: 'Collabcanvas',
    desc: 'A real-time collaborative whiteboard. Multi-user sync, live presence, and hand-rolled JWT auth — front-end through to the socket server.',
    tags: ['Next.js', 'Socket.IO', 'JWT auth'],
  },
  {
    n: '02',
    title: 'Instax Mini 12',
    desc: 'A scroll-driven 3D product showcase — an interactive camera you can spin, configure, and inspect in the browser.',
    tags: ['React Three Fiber', 'GSAP', 'Vite'],
  },
  {
    n: '03',
    title: 'DocChat',
    desc: 'Retrieval-augmented Q&A over your own documents — embeddings, vector search, and a clean chat interface.',
    tags: ['RAG', 'Embeddings', 'Vector search'],
  },
  {
    n: '04',
    title: 'Devtool (shipped)',
    desc: 'A small command-line tool that automated a recurring chore in my own workflow — now published and used by others.',
    tags: ['TypeScript', 'CLI', 'npm'],
  },
]

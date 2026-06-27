export type Project = {
  /** Two-digit index shown in the corner of the card, e.g. "01". */
  n: string
  title: string
  desc: string
  tags: string[]
  /** Live project URL. Renders a "View live" link on the card when present. */
  url?: string
  /**
   * Cover image shown on the card. Optional — without it the card stays
   * text-only as before. Files live in `public/projects/`, referenced from the
   * site root, e.g. '/projects/r3f-cover.jpg'.
   */
  cover?: string
  /** Demo video (mp4/webm) played in the lightbox, e.g. '/projects/r3f-demo.mp4'. */
  video?: string
  /**
   * Embedded video URL (Vimeo/YouTube) shown in the lightbox via an iframe.
   * Use the *embed* URL, e.g. 'https://player.vimeo.com/video/123456789'
   * (Vimeo) or 'https://www.youtube.com/embed/VIDEO_ID' (YouTube).
   * Takes precedence over `video` when both are set.
   */
  embed?: string
  /** Screenshot paths shown in the lightbox gallery. */
  shots?: string[]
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
    tags: ['React Three Fiber', 'GSAP', 'Three.js'],
    // --- Your R3F project media ---
    url: 'https://instaxfujifilm.vercel.app/',
    cover: '/projects/r3f-cover.png',
    // Paste your Vimeo *embed* URL here, e.g. 'https://player.vimeo.com/video/123456789'
    embed: 'https://player.vimeo.com/video/1205056677',
    shots: ['/projects/r3f-1.jpg', '/projects/r3f-2.jpg', '/projects/r3f-3.jpg'],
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

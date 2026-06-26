export type StackGroup = {
  title: string
  items: string[]
}

/* Toolkit lists carried over verbatim from the prototype. */
export const stack: StackGroup[] = [
  {
    title: 'Frontend',
    items: ['React & Next.js', 'TypeScript', 'Three.js / React Three Fiber', 'GSAP', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    items: ['Node.js & Express', 'Socket.IO (real-time)', 'REST APIs', 'JWT & auth from scratch', 'MongoDB', 'PostgreSQL'],
  },
  {
    title: 'Tooling & infra',
    items: ['Vite', 'Git & GitHub', 'Vercel', 'Railway / Fly.io', 'Docker'],
  },
  {
    title: 'Languages & systems',
    items: ['Python', 'C++', 'CUDA', 'OpenMP', 'Parallel computing'],
  },
]

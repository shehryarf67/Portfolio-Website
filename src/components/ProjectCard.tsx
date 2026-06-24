import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { Project } from '../data/projects'

/**
 * A glass project card with the prototype's pointer-driven 3D tilt. The tilt is
 * applied as an inline transform (so the CSS `:hover` glass styling still
 * layers on top) and is skipped entirely under reduced motion.
 */
export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${-py * 9}deg) rotateY(${px * 9}deg) translateZ(12px)`
  }

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <article className="card" ref={ref} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <span className="pnum">{project.n}</span>
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
      <div className="tags">
        {project.tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  )
}

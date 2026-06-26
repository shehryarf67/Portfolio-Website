import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { Project } from '../data/projects'
import { Lightbox } from './Lightbox'

/**
 * A glass project card with the prototype's pointer-driven 3D tilt. The tilt is
 * applied as an inline transform (so the CSS `:hover` glass styling still
 * layers on top) and is skipped entirely under reduced motion.
 *
 * When a project has media (video or screenshots), the cover image becomes a
 * button that opens a {@link Lightbox}.
 */
export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)

  const hasMedia = Boolean(project.embed || project.video || (project.shots && project.shots.length > 0))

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
      {project.cover &&
        (hasMedia ? (
          <button className="card-media" onClick={() => setOpen(true)} aria-label={`View ${project.title} media`}>
            <img src={project.cover} alt={`${project.title} preview`} loading="lazy" />
            <span className="card-media-badge">▶ Watch demo</span>
          </button>
        ) : (
          <div className="card-media">
            <img src={project.cover} alt={`${project.title} preview`} loading="lazy" />
          </div>
        ))}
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
      {project.url && (
        <a className="card-link" href={project.url} target="_blank" rel="noreferrer">
          View live
          <span className="arrow">→</span>
        </a>
      )}

      {hasMedia && <Lightbox project={project} open={open} onClose={() => setOpen(false)} />}
    </article>
  )
}

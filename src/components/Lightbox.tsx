import { useEffect } from 'react'
import type { Project } from '../data/projects'

/**
 * Full-screen overlay showing a project's demo video and screenshot gallery.
 * Closes on Escape or backdrop click. Rendered only while `open` is true so the
 * video element is created/destroyed with the modal (no background playback).
 */
export function Lightbox({ project, open, onClose }: { project: Project; open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Close">
          &times;
        </button>
        <div className="lightbox-head">
          <h3>{project.title}</h3>
          {project.url && (
            <a className="btn primary" href={project.url} target="_blank" rel="noreferrer">
              View live
              <span className="arrow">→</span>
            </a>
          )}
        </div>

        {project.embed ? (
          <div className="lightbox-video">
            <iframe
              src={project.embed}
              title={`${project.title} demo`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          project.video && (
            <video className="lightbox-video" src={project.video} controls autoPlay muted loop playsInline />
          )
        )}

        {project.shots && project.shots.length > 0 && (
          <div className="lightbox-shots">
            {project.shots.map((src) => (
              <img key={src} src={src} alt={`${project.title} screenshot`} loading="lazy" />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

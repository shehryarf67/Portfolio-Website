import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Cycles through `phrases` with a typewriter effect — types a line, holds,
 * deletes it, then moves to the next (looping). Under reduced motion it shows
 * the first phrase statically with no animation.
 */
export function TypingText({ phrases }: { phrases: string[] }) {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return
    const current = phrases[index]

    // Finished typing the line → pause, then start deleting.
    if (!deleting && text === current) {
      const hold = setTimeout(() => setDeleting(true), 1700)
      return () => clearTimeout(hold)
    }

    // Finished deleting → advance to the next phrase.
    if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % phrases.length)
      return
    }

    const next = deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)
    const tick = setTimeout(() => setText(next), deleting ? 35 : 65)
    return () => clearTimeout(tick)
  }, [text, deleting, index, phrases, reduced])

  if (reduced) {
    return <span className="typing">{phrases[0]}</span>
  }

  return (
    <span className="typing">
      {text}
      <span className="typing-cursor" aria-hidden="true" />
    </span>
  )
}

import { createElement, useRef } from 'react'
import type { ElementType, ReactNode, Ref } from 'react'
import { useInView } from 'framer-motion'

type RevealProps = {
  /** Element to render. Defaults to a `div`. */
  as?: ElementType
  /** 'reveal' = fade-up the element itself; 'stagger' = animate children in sequence. */
  variant?: 'reveal' | 'stagger'
  className?: string
  children?: ReactNode
}

/**
 * Drives the prototype's exact CSS reveal/stagger animations: it adds the base
 * class (`reveal` or `stagger`) and toggles `go` once the element scrolls into
 * view. The transition timings live entirely in `global.css`, so this matches
 * the reference one-to-one. Mirrors the original IntersectionObserver
 * (threshold 0.15, fire once).
 */
export function Reveal({ as: Tag = 'div', variant = 'reveal', className = '', children }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const cls = [variant, className, inView ? 'go' : ''].filter(Boolean).join(' ')

  return createElement(Tag, { ref: ref as Ref<HTMLElement>, className: cls }, children)
}

import { useEffect, useRef } from 'react'

export type Pointer = { x: number; y: number }

/**
 * Tracks the pointer position normalised to [-1, 1] across the viewport,
 * matching the prototype's `(clientX / innerWidth) * 2 - 1` mapping (y is not
 * inverted). Returns a ref so consumers can read it inside a render loop
 * without triggering React re-renders.
 *
 * The background canvas has `pointer-events: none`, so R3F's built-in pointer
 * never updates — we listen on `window` instead.
 */
export function usePointer() {
  const pointer = useRef<Pointer>({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return pointer
}

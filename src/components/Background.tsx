import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotion } from 'framer-motion'
import { Scene } from './Scene'

/**
 * Fixed, full-viewport R3F canvas that sits behind all content (z-index 1,
 * pointer-events none) with a transparent clear colour so the CSS aura shows
 * through. Pixel ratio is capped at 2, matching the prototype.
 *
 * Render-loop control:
 *  - reduced motion → 'demand' (a single static render, no animation)
 *  - tab hidden     → 'demand' (loop paused)
 *  - otherwise      → 'always'
 */
export function Background() {
  const reduced = useReducedMotion()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const frameloop = reduced || hidden ? 'demand' : 'always'

  return (
    <Canvas
      id="bg"
      dpr={[1, 2]}
      frameloop={frameloop}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), 0)}
      style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none' }}
    >
      <Scene />
    </Canvas>
  )
}

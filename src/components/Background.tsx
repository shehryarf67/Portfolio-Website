import { useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotion } from 'framer-motion'
import { Scene } from './Scene'

// Keep the shape's apparent size consistent across aspect ratios by pulling the
// camera back on wide/short viewports. Off by default to match the prototype's
// fixed camera at [0, 0, 5]; flip to true if you want size independent of height.
const ADAPT_CAMERA_TO_ASPECT = false

/**
 * Drives the renderer size and camera aspect from the *window* (not the R3F
 * container), matching the prototype's `resize()`. The canvas wrapper is the
 * full viewport, so this keeps the projection correct on every window resize.
 */
function WindowResize() {
  const camera = useThree((state) => state.camera)
  const setSize = useThree((state) => state.setSize)

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      setSize(w, h)
      if (camera instanceof THREE.PerspectiveCamera) {
        camera.aspect = w / h
        if (ADAPT_CAMERA_TO_ASPECT) {
          camera.position.z = camera.aspect > 1.6 ? 6.5 : 5
        }
        camera.updateProjectionMatrix()
      }
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [camera, setSize])

  return null
}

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
    // Full-viewport wrapper (position: fixed; inset: 0; 100vw/100vh; z-index 1;
    // pointer-events: none — see #bg in global.css). The Canvas fills it 100%/100%.
    <div id="bg">
      <Canvas
        // Replicate the prototype's raw three r128 pipeline so the wireframe purple
        // renders identically: legacy = no colour management, linear = no sRGB
        // output encoding, flat = no tone mapping (R3F otherwise applies ACES,
        // which dulls the bright accent colours).
        legacy
        linear
        flat
        dpr={[1, 2]}
        frameloop={frameloop}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), 0)}
        style={{ width: '100%', height: '100%' }}
      >
        <WindowResize />
        <Scene />
      </Canvas>
    </div>
  )
}

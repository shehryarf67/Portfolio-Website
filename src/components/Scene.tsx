import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import { usePointer } from '../hooks/usePointer'

const ACCENT = '#8b7cf6' // violet — outer wireframe + dust
const ACCENT2 = '#22d3ee' // cyan — shell + inner wireframe
const DUST_COUNT = 520

/**
 * Declarative R3F rebuild of the prototype's Three.js scene — a 1:1 port of the
 * reference values:
 *  - outer wireframe icosahedron (radius 1.65, detail 1)
 *  - faint translucent shell mesh (same geometry)
 *  - inner, counter-rotating wireframe icosahedron (radius 0.95, detail 0)
 *  - a 520-point dust field on a spherical shell (radius 3..7)
 *
 * Everything lives in one group centred at the origin; the camera always looks
 * at the origin, so the shape sits dead-centre — matching the prototype exactly.
 */
export function Scene() {
  const pointer = usePointer()
  const group = useRef<THREE.Group>(null)
  const inner = useRef<THREE.LineSegments>(null)
  const dust = useRef<THREE.Points>(null)

  const edgesGeometry = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.65, 1)),
    [],
  )
  const innerEdgesGeometry = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.95, 0)),
    [],
  )
  const dustGeometry = useMemo(() => {
    const positions = new Float32Array(DUST_COUNT * 3)
    for (let i = 0; i < DUST_COUNT; i++) {
      const r = 3 + Math.random() * 4
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(ph) * Math.cos(th)
      positions[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th)
      positions[i * 3 + 2] = r * Math.cos(ph)
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geometry
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const p = pointer.current

    if (group.current) {
      // Slow Y auto-spin (0.12 rad/s) + pointer parallax.
      group.current.rotation.y = t * 0.12 + p.x * 0.35
      group.current.rotation.x = p.y * 0.22
    }
    if (inner.current) {
      // Inner ico counter-rotates faster.
      inner.current.rotation.y = -t * 0.3
      inner.current.rotation.x = t * 0.18
    }
    if (dust.current) {
      dust.current.rotation.y = t * 0.03
    }

    // Camera eases toward the pointer (depth parallax), always looking at origin.
    const cam = state.camera
    cam.position.x += (p.x * 0.4 - cam.position.x) * 0.04
    cam.position.y += (-p.y * 0.3 - cam.position.y) * 0.04
    cam.lookAt(0, 0, 0)
  })

  return (
    <>
      <PerspectiveCamera makeDefault fov={50} position={[0, 0, 5]} near={0.1} far={100} />

      <group ref={group}>
        <lineSegments geometry={edgesGeometry}>
          <lineBasicMaterial color={ACCENT} transparent opacity={0.85} />
        </lineSegments>

        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshBasicMaterial color={ACCENT2} transparent opacity={0.05} side={THREE.DoubleSide} />
        </mesh>

        <lineSegments ref={inner} geometry={innerEdgesGeometry}>
          <lineBasicMaterial color={ACCENT2} transparent opacity={0.55} />
        </lineSegments>

        <points ref={dust} geometry={dustGeometry}>
          <pointsMaterial color={ACCENT} size={0.022} transparent opacity={0.55} />
        </points>
      </group>
    </>
  )
}

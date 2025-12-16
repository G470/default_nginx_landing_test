"use client"

import { Canvas } from "@react-three/fiber"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

function DotOrbitCanvas({
  dotColor,
  orbitColor,
  speed,
  intensity,
}: {
  dotColor: string
  orbitColor: string
  speed: number
  intensity: number
}) {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.z = state.clock.elapsedTime * speed * 0.1
    }
  })

  const dots = Array.from({ length: 50 }, (_, i) => {
    const angle = (i / 50) * Math.PI * 2
    const radius = 0.3 + (i % 3) * 0.1
    return { angle, radius, delay: i * 0.1 }
  })

  return (
    <group ref={group}>
      {dots.map((dot, i) => (
        <Dot key={i} {...dot} color={dotColor} speed={speed} intensity={intensity} />
      ))}
      <OrbitRing color={orbitColor} speed={speed} />
    </group>
  )
}

function Dot({
  angle,
  radius,
  delay,
  color,
  speed,
  intensity,
}: {
  angle: number
  radius: number
  delay: number
  color: string
  speed: number
  intensity: number
}) {
  const mesh = useRef<THREE.Mesh>(null)
  const x = Math.cos(angle) * radius
  const y = Math.sin(angle) * radius

  useFrame((state) => {
    if (mesh.current && mesh.current.material instanceof THREE.MeshBasicMaterial) {
      const time = state.clock.elapsedTime * speed + delay
      mesh.current.position.x = x + Math.sin(time) * 0.05 * intensity
      mesh.current.position.y = y + Math.cos(time * 0.7) * 0.05 * intensity
      mesh.current.material.opacity = 0.3 + Math.sin(time * 2) * 0.3
    }
  })

  return (
    <mesh ref={mesh} position={[x, y, 0]}>
      <sphereGeometry args={[0.01, 8, 8]} />
      <meshBasicMaterial color={color} transparent />
    </mesh>
  )
}

function OrbitRing({
  color,
  speed,
}: {
  color: string
  speed: number
}) {
  const mesh = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (mesh.current && mesh.current.material instanceof THREE.MeshBasicMaterial) {
      mesh.current.rotation.z = state.clock.elapsedTime * speed * 0.05
      mesh.current.material.opacity = 0.1 + Math.sin(state.clock.elapsedTime * speed) * 0.05
    }
  })

  return (
    <mesh ref={mesh}>
      <ringGeometry args={[0.2, 0.5, 64]} />
      <meshBasicMaterial color={color} transparent side={THREE.DoubleSide} />
    </mesh>
  )
}

export function DotOrbit({
  className,
  dotColor = "#333333",
  orbitColor = "#1a1a1a",
  speed = 1.0,
  intensity = 1.0,
}: {
  className?: string
  dotColor?: string
  orbitColor?: string
  speed?: number
  intensity?: number
}) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, 1], fov: 75 }}>
        <DotOrbitCanvas
          dotColor={dotColor}
          orbitColor={orbitColor}
          speed={speed}
          intensity={intensity}
        />
      </Canvas>
    </div>
  )
}


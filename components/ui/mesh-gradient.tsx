"use client"

import { Canvas } from "@react-three/fiber"
import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

const meshGradientVertexShader = `
  uniform float time;
  uniform float speed;
  varying vec2 vUv;
  varying vec3 vPosition;
  
  void main() {
    vUv = uv;
    vPosition = position;
    
    vec3 pos = position;
    float wave = sin(pos.x * 3.0 + time * speed) * cos(pos.y * 3.0 + time * speed * 0.7);
    pos.z += wave * 0.1;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const meshGradientFragmentShader = `
  uniform float time;
  uniform float speed;
  uniform vec3 color1;
  uniform vec3 color2;
  uniform vec3 color3;
  uniform vec3 color4;
  varying vec2 vUv;
  varying vec3 vPosition;
  
  vec3 mixColors(vec3 c1, vec3 c2, vec3 c3, vec3 c4, float t) {
    t = clamp(t, 0.0, 1.0);
    if (t < 0.33) {
      return mix(c1, c2, t * 3.0);
    } else if (t < 0.66) {
      return mix(c2, c3, (t - 0.33) * 3.0);
    } else {
      return mix(c3, c4, (t - 0.66) * 3.0);
    }
  }
  
  void main() {
    vec2 uv = vUv;
    
    float noise = sin(uv.x * 10.0 + time * speed) * cos(uv.y * 10.0 + time * speed * 0.8);
    noise += sin(uv.x * 20.0 - time * speed * 1.5) * cos(uv.y * 15.0 + time * speed) * 0.5;
    noise = noise * 0.5 + 0.5;
    
    float dist = length(uv - 0.5);
    float gradient = 1.0 - dist * 1.5;
    
    vec3 color = mixColors(color1, color2, color3, color4, noise);
    color = mix(color, vec3(0.0), pow(dist, 1.5));
    
    gl_FragColor = vec4(color, gradient);
  }
`

function MeshGradientCanvas({
  colors,
  speed,
  wireframe,
  backgroundColor,
}: {
  colors: string[]
  speed: number
  wireframe?: string
  backgroundColor?: string
}) {
  const mesh = useRef<THREE.Mesh>(null)

  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      speed: { value: speed },
      color1: { value: new THREE.Color(colors[0] || "#000000") },
      color2: { value: new THREE.Color(colors[1] || "#1a1a1a") },
      color3: { value: new THREE.Color(colors[2] || "#333333") },
      color4: { value: new THREE.Color(colors[3] || "#ffffff") },
    }),
    [colors, speed],
  )

  useFrame((state) => {
    if (mesh.current) {
      uniforms.time.value = state.clock.elapsedTime
    }
  })

  return (
    <mesh ref={mesh} position={[0, 0, 0]}>
      <planeGeometry args={[2, 2, 64, 64]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={meshGradientVertexShader}
        fragmentShader={meshGradientFragmentShader}
        transparent
        side={THREE.DoubleSide}
        wireframe={wireframe === "true"}
      />
    </mesh>
  )
}

export function MeshGradient({
  className,
  colors = ["#000000", "#1a1a1a", "#333333", "#ffffff"],
  speed = 1.0,
  wireframe,
  backgroundColor = "#000000",
}: {
  className?: string
  colors?: string[]
  speed?: number
  wireframe?: string
  backgroundColor?: string
}) {
  return (
    <div className={className} style={{ backgroundColor }}>
      <Canvas camera={{ position: [0, 0, 1], fov: 75 }}>
        <MeshGradientCanvas
          colors={colors}
          speed={speed}
          wireframe={wireframe}
          backgroundColor={backgroundColor}
        />
      </Canvas>
    </div>
  )
}


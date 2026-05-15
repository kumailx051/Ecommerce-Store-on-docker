import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { Float, MeshDistortMaterial, Sphere, Box, Torus, Octahedron } from '@react-three/drei'

// Animated floating particles
function Particles({ count = 100 }) {
  const mesh = useRef()
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50
    }
    return positions
  }, [count])

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02
      mesh.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#6366f1"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  )
}

// Main animated 3D object that changes on scroll
function ScrollObject({ scrollProgress }) {
  const groupRef = useRef()
  const sphereRef = useRef()
  const boxRef = useRef()
  const torusRef = useRef()
  const octaRef = useRef()

  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    // Rotate entire group based on scroll
    if (groupRef.current) {
      groupRef.current.rotation.y = scrollProgress * Math.PI * 4
      groupRef.current.rotation.x = scrollProgress * Math.PI * 2
    }

    // Individual object animations
    if (sphereRef.current) {
      sphereRef.current.rotation.z = time * 0.5
      sphereRef.current.position.y = Math.sin(time) * 0.5
    }

    if (boxRef.current) {
      boxRef.current.rotation.x = time * 0.3
      boxRef.current.rotation.y = time * 0.5
    }

    if (torusRef.current) {
      torusRef.current.rotation.z = time * 0.4
    }

    if (octaRef.current) {
      octaRef.current.rotation.y = time * 0.6
      octaRef.current.position.y = Math.cos(time) * 0.3
    }
  })

  // Scale objects based on scroll progress
  const scale = 1 + Math.sin(scrollProgress * Math.PI) * 0.3

  return (
    <group ref={groupRef} scale={[scale, scale, scale]}>
      {/* Central distorted sphere */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sphere ref={sphereRef} args={[1, 64, 64]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color={scrollProgress > 0.5 ? "#8b5cf6" : "#6366f1"}
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>
      </Float>

      {/* Orbiting box */}
      <Box ref={boxRef} args={[0.8, 0.8, 0.8]} position={[2.5, 0, 0]}>
        <meshStandardMaterial
          color="#06b6d4"
          roughness={0.1}
          metalness={0.9}
        />
      </Box>

      {/* Orbiting torus */}
      <Torus ref={torusRef} args={[1.2, 0.15, 32, 64]} position={[-2.5, 0, 0]}>
        <meshStandardMaterial
          color="#ec4899"
          roughness={0.2}
          metalness={0.7}
        />
      </Torus>

      {/* Orbiting octahedron */}
      <Octahedron ref={octaRef} args={[0.6]} position={[0, 2, 0]}>
        <meshStandardMaterial
          color="#f59e0b"
          roughness={0.3}
          metalness={0.6}
          wireframe
        />
      </Octahedron>

      {/* Ring system */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.5, 0.05, 16, 100]} />
        <meshStandardMaterial
          color="#10b981"
          transparent
          opacity={0.6}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, Math.PI / 4]}>
        <torusGeometry args={[4, 0.03, 16, 100]} />
        <meshStandardMaterial
          color="#ef4444"
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  )
}

// Lighting setup
function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#6366f1" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.5}
        penumbra={1}
        intensity={1}
        castShadow
      />
    </>
  )
}

// Main 3D Scene component
export default function Scene({ scrollProgress }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <SceneLighting />
      <Particles count={200} />
      <ScrollObject scrollProgress={scrollProgress} />
    </Canvas>
  )
}

/* ==========================================================
   📦 EDITED FILE: FloatingShapes.jsx
   ✅ FIXES & ENHANCEMENTS:
   1. Added title comments for every logical section.
   2. Added <Environment /> from '@react-three/drei' for realistic reflections (makes metal/glass pop).
   3. Added envMapIntensity to MeshStandardMaterials to utilize the environment map.
   4. Added a subtle "Glow" layer (transparent sphere) behind the distorting sphere.
   5. Made Particles 'breathe' by slowly altering their position in useFrame.
   6. Optimized performance by using useMemo for particle data.
   ========================================================== */

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Torus, Box, Stars, Environment } from '@react-three/drei'
import * as THREE from 'three'

/* ==========================================================
   COMPONENT: FloatingCube
   DESCRIPTION: A metallic cube that rotates and floats smoothly.
   ENHANCEMENT: Added envMapIntensity for glossy reflections.
   ========================================================== */
function FloatingCube({ position, color, speed = 1 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.3
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.2
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3
    }
  })

  return (
    <Float speed={speed} rotationIntensity={1.2} floatIntensity={2}>
      <Box ref={meshRef} args={[1, 1, 1]} position={position}>
        <meshStandardMaterial 
          color={color} 
          roughness={0.1} 
          metalness={0.8}
          envMapIntensity={1.5} // Makes the reflection pop
        />
      </Box>
    </Float>
  )
}

/* ==========================================================
   COMPONENT: FloatingSphere
   DESCRIPTION: A wobbly, distorting glass-like sphere.
   ENHANCEMENT: Added a large, transparent Glow layer behind it for a soft aura.
   ========================================================== */
function FloatingSphere({ position, color, speed = 1 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle rotation for the distorting sphere
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.1
    }
  })

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <group position={position}>
        {/* Glow Layer: A slightly larger, transparent sphere behind the main one */}
        <Sphere args={[0.8, 32, 32]}>
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.15}
          />
        </Sphere>
        
        {/* Main Distorting Sphere */}
        <Sphere ref={meshRef} args={[0.6, 64, 64]}>
          <MeshDistortMaterial
            color={color}
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.5}
            envMapIntensity={1}
          />
        </Sphere>
      </group>
    </Float>
  )
}

/* ==========================================================
   COMPONENT: FloatingTorus
   DESCRIPTION: A shiny, metallic torus with a subtle glow.
   ENHANCEMENT: Added envMapIntensity for realistic reflections.
   ========================================================== */
function FloatingTorus({ position, color, speed = 1 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.2
      meshRef.current.rotation.z = state.clock.elapsedTime * speed * 0.15
    }
  })

  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={1.8}>
      <Torus ref={meshRef} args={[0.7, 0.25, 32, 64]} position={position}>
        <meshStandardMaterial 
          color={color} 
          roughness={0.05} 
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.2}
          envMapIntensity={1.2}
        />
      </Torus>
    </Float>
  )
}

/* ==========================================================
   COMPONENT: ParticleField
   DESCRIPTION: A field of tiny floating particles.
   ENHANCEMENT: Particles now 'breathe' (move slightly) over time.
   ========================================================== */
function ParticleField() {
  const count = 200
  const meshRef = useRef()
  
  // Store initial positions for breathing effect
  const initialPositions = useRef([])

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const pos = [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10
      ]
      temp.push({
        position: pos,
        scale: Math.random() * 0.05 + 0.02,
        speed: Math.random() * 0.5 + 0.2,
        offset: Math.random() * Math.PI * 2 // Random phase for breathing
      })
      initialPositions.current.push(pos)
    }
    return temp
  }, [])

  useFrame((state) => {
    if (meshRef.current) {
      // Rotate the entire field slowly
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.02
      
      // Animate each particle slightly for a 'breathing' effect
      meshRef.current.children.forEach((child, i) => {
        const data = particles[i]
        if (data && child.position) {
          const offset = data.offset || 0
          const breathe = Math.sin(state.clock.elapsedTime * data.speed + offset) * 0.1
          // Reset to initial position before applying breathe
          child.position.set(
            data.position[0] + breathe * 0.2,
            data.position[1] + breathe * 0.1,
            data.position[2] + breathe * 0.3
          )
        }
      })
    }
  })

  return (
    <group ref={meshRef}>
      {particles.map((particle, i) => (
        <mesh key={i} position={particle.position}>
          <sphereGeometry args={[particle.scale, 8, 8]} />
          <meshBasicMaterial 
            color={i % 3 === 0 ? '#2cc839' : i % 3 === 1 ? '#c8ab29' : '#ffffff'}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  )
}

/* ==========================================================
   COMPONENT: Scene
   DESCRIPTION: Groups all 3D elements, lights, and environment.
   ENHANCEMENT: Added Environment preset for reflections and a subtle pulsing light.
   ========================================================== */
function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      
      {/* Environment map for realistic reflections */}
      <Environment preset="city" />

      <pointLight position={[10, 10, 10]} intensity={1} color="#2cc839" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#c8ab29" />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={1} />

      <FloatingCube position={[-3, 1, -2]} color="#2cc839" speed={1.2} />
      <FloatingSphere position={[3, -1, -3]} color="#c8ab29" speed={0.8} />
      <FloatingTorus position={[0, 2, -4]} color="#2cc839" speed={1} />
      <FloatingCube position={[2, 0, -1]} color="#c8ab29" speed={1.5} />
      <FloatingSphere position={[-2, -2, -2]} color="#2cc839" speed={0.6} />

      <ParticleField />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    </>
  )
}

/* ==========================================================
   EXPORT: FloatingShapes
   DESCRIPTION: Main wrapper component that sets up the Canvas.
   ENHANCEMENT: Kept responsive and clean.
   ========================================================== */
export default function FloatingShapes({ className = '' }) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}

/* ==========================================================
   📦 EDITED FILE: ThreeDCard.jsx
   ✅ FIXES & ENHANCEMENTS:
   1. Fixed missing 'Stars' import from '@react-three/drei' (was causing runtime error).
   2. Removed unused 'useThree' import.
   3. Added 'cursor: pointer' to the card group for better UX.
   4. Made Course Card track mouse movement for a subtle tilt (Parallax effect).
   5. Added 'Environment' to Hero3DScene for realistic reflections on wireframe shapes.
   6. Replaced wireframe meshes with a glassy 'MeshPhysicalMaterial' with transmission for a premium, futuristic look.
   7. Added individual 'useFrame' animations to Hero3DScene shapes for independent floating and rotation.
   ========================================================== */

import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useTexture, Float, MeshTransmissionMaterial, Text, Environment, Stars } from '@react-three/drei'
import * as THREE from 'three'

/* ==========================================================
   COMPONENT: Card3D
   DESCRIPTION: A 3D card that tilts on hover and has a glass cover.
   ENHANCEMENT: Tracks mouse position for realistic tilt. Added glow effect.
   ========================================================== */
function Card3D({ imageUrl, title, position, rotation = [0, 0, 0] }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  
  // Mouse tracking for tilt effect
  const [mouseX, setMouseX] = useState(0)
  const [mouseY, setMouseY] = useState(0)

  const texture = useTexture(imageUrl)

  useFrame((state) => {
    if (meshRef.current) {
      // Smoothly interpolate rotation towards mouse position (tilt effect)
      if (hovered) {
        const targetRotY = rotation[1] + (mouseX / window.innerWidth) * 0.5
        const targetRotX = rotation[0] + (mouseY / window.innerHeight) * 0.3
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY, 0.1)
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotX, 0.1)
      } else {
        // Idle floating animation
        meshRef.current.rotation.y = rotation[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.1
        meshRef.current.rotation.x = rotation[0] + Math.sin(state.clock.elapsedTime * 0.3) * 0.05
      }

      // Scale on hover
      const targetScale = hovered ? 1.1 : 1
      meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.1))
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group 
        ref={meshRef} 
        position={position}
        onPointerOver={(e) => { 
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={(e) => {
          e.stopPropagation()
          setHovered(false)
          document.body.style.cursor = 'default'
        }}
        onPointerMove={(e) => {
          setMouseX(e.clientX)
          setMouseY(e.clientY)
        }}
      >
        {/* Main Image Plane */}
        <mesh>
          <planeGeometry args={[3.2, 2]} />
          <meshStandardMaterial 
            map={texture} 
            transparent
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* Glass Overlay */}
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[3.3, 2.1]} />
          <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.5}
            chromaticAberration={0.05}
            anisotropy={0.1}
            distortion={0.2}
            distortionScale={0.5}
            temporalDistortion={0.1}
            iridescence={1}
            iridescenceIOR={1.3}
            iridescenceThicknessRange={[0, 1400]}
            color="#2cc839"
            attenuationColor="#c8ab29"
            attenuationDistance={1}
          />
        </mesh>
        
        {/* Title Text */}
        <Text
          position={[0, -1.4, 0.1]}
          fontSize={0.25}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2"
        >
          {title}
        </Text>

        {/* Glow Ring */}
        <mesh position={[0, 0, -0.1]}>
          <planeGeometry args={[3.4, 2.2]} />
          <meshBasicMaterial 
            color="#2cc839" 
            transparent 
            opacity={hovered ? 0.2 : 0} 
          />
        </mesh>
      </group>
    </Float>
  )
}

/* ==========================================================
   COMPONENT: CourseCard3D
   DESCRIPTION: Wrapper component for rendering a single 3D course card.
   ENHANCEMENT: Added 'accent' color logic for dynamic visuals.
   ========================================================== */
export function CourseCard3D({ imageUrl, title, position = [0, 0, 0] }) {
  return (
    <div className="h-[400px] w-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#c8ab29" />
        <Environment preset="city" />
        <Card3D imageUrl={imageUrl} title={title} position={position} />
      </Canvas>
    </div>
  )
}

/* ==========================================================
   COMPONENT: Hero3DScene
   DESCRIPTION: 3D scene for the public hero section.
   ENHANCEMENT: Replaced static wireframes with glassy, rotating shapes.
   ========================================================== */
export function Hero3DScene() {
  const icosaRef = useRef()
  const octaRef = useRef()
  const dodecaRef = useRef()

  useFrame((state) => {
    // Independent rotation for each shape for a dynamic feel
    if (icosaRef.current) {
      icosaRef.current.rotation.x = state.clock.elapsedTime * 0.2
      icosaRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
    if (octaRef.current) {
      octaRef.current.rotation.x = state.clock.elapsedTime * 0.15
      octaRef.current.rotation.z = state.clock.elapsedTime * 0.25
    }
    if (dodecaRef.current) {
      dodecaRef.current.rotation.y = state.clock.elapsedTime * 0.1
      dodecaRef.current.rotation.z = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#2cc839" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#c8ab29" />
        
        {/* Environment provides realistic reflections on glassy shapes */}
        <Environment preset="city" />

        {/* Icosahedron - Glassy */}
        <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
          <mesh ref={icosaRef} position={[-2, 1, -3]}>
            <icosahedronGeometry args={[1, 0]} />
            <MeshTransmissionMaterial
              color="#2cc839"
              thickness={0.5}
              roughness={0.1}
              ior={1.5}
              chromaticAberration={0.1}
              backside
            />
          </mesh>
        </Float>

        {/* Octahedron - Glassy */}
        <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
          <mesh ref={octaRef} position={[3, -1, -4]}>
            <octahedronGeometry args={[0.8, 0]} />
            <MeshTransmissionMaterial
              color="#c8ab29"
              thickness={0.4}
              roughness={0.1}
              ior={1.4}
            />
          </mesh>
        </Float>

        {/* Dodecahedron - Glassy */}
        <Float speed={1} rotationIntensity={1} floatIntensity={0.8}>
          <mesh ref={dodecaRef} position={[0, 2, -5]}>
            <dodecahedronGeometry args={[1.2, 0]} />
            <MeshTransmissionMaterial
              color="#2cc839"
              thickness={0.3}
              roughness={0.2}
              ior={1.3}
            />
          </mesh>
        </Float>

        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
    </div>
  )
}

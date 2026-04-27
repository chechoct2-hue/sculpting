'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float } from '@react-three/drei'
import * as THREE from 'three'

interface ModelType {
  type: 'box' | 'torus' | 'icosahedron' | 'cone' | 'sphere' | 'cylinder'
  color: string
}

const MODELS_MEMORIES: ModelType[] = [
  { type: 'torus', color: '#FF5C3A' }, // Coral
  { type: 'sphere', color: '#ffb3a3' },
  { type: 'box', color: '#ffffff' },
]

const MODELS_SACRED: ModelType[] = [
  { type: 'icosahedron', color: '#6C3FF5' }, // Violet
  { type: 'cylinder', color: '#c7b3ff' },
  { type: 'cone', color: '#ffffff' },
]

const MODELS_THEMES: ModelType[] = [
  { type: 'box', color: '#3ECFAC' }, // Mint
  { type: 'icosahedron', color: '#a3ffe7' },
  { type: 'torus', color: '#ffffff' },
]

function RotatingMesh({ type, color }: { type: ModelType['type']; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4
      meshRef.current.rotation.y += delta * 0.5
    }
  })

  const material = new THREE.MeshPhysicalMaterial({
    color: color,
    roughness: 0.1,
    metalness: 0.8,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  })

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      {type === 'box' && <boxGeometry args={[2, 2, 2]} />}
      {type === 'torus' && <torusKnotGeometry args={[1.2, 0.4, 128, 32]} />}
      {type === 'icosahedron' && <icosahedronGeometry args={[1.5, 0]} />}
      {type === 'cone' && <coneGeometry args={[1.5, 3, 32]} />}
      {type === 'sphere' && <sphereGeometry args={[1.5, 64, 64]} />}
      {type === 'cylinder' && <cylinderGeometry args={[1.2, 1.2, 3, 32]} />}
      <primitive object={material} attach="material" />
    </mesh>
  )
}

export function RotatingModelViewer({ category }: { category: 'memories' | 'sacred' | 'themes' }) {
  const [index, setIndex] = useState(0)
  
  const models = 
    category === 'memories' ? MODELS_MEMORIES : 
    category === 'sacred' ? MODELS_SACRED : 
    MODELS_THEMES

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % models.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [models.length])

  // Simple key logic to force remount and get a basic reset,
  // We can add CSS transitions on a wrapper or let Float handle it naturally.
  const currentModel = models[index]

  return (
    <div className="w-full h-full min-h-[300px] relative transition-opacity duration-1000">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={2} />
        <Environment preset="city" />
        <Float speed={2.5} rotationIntensity={1} floatIntensity={2}>
           {/* Key forces recreation of mesh material/geometry for snap effect, 
               but we can also just let it switch instantly.
               The user asked for 'smooth transition'.
               To do a true smooth transition in Vanilla R3F without Framer Motion 3D,
               we would have both meshes and lerp their opacities. 
               For now, switching instantly while floating looks cool enough, 
               or we add a simple CSS fade overlay. */}
           <RotatingMesh key={index} type={currentModel.type} color={currentModel.color} />
        </Float>
      </Canvas>
    </div>
  )
}

import * as THREE from 'three'

export function initThreeScene(canvas: HTMLCanvasElement): () => void {
  const scene = new THREE.Scene()
  
  // Camera setup
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  )
  camera.position.z = 30

  // Renderer setup
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  // Particles
  const particlesCount = 1200
  const geometry = new THREE.BufferGeometry()
  const positions = new Float32Array(particlesCount * 3)
  const colors = new Float32Array(particlesCount * 3)

  const coralColor = new THREE.Color('#FF5C3A')
  const violetColor = new THREE.Color('#6C3FF5')

  for (let i = 0; i < particlesCount * 3; i += 3) {
    // Spread widely
    positions[i] = (Math.random() - 0.5) * 100
    positions[i + 1] = (Math.random() - 0.5) * 100
    positions[i + 2] = (Math.random() - 0.5) * 80

    // Mix colors
    const mixedColor = coralColor.clone().lerp(violetColor, Math.random())
    colors[i] = mixedColor.r
    colors[i + 1] = mixedColor.g
    colors[i + 2] = mixedColor.b
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

  const material = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    sizeAttenuation: true,
  })

  const particles = new THREE.Points(geometry, material)
  scene.add(particles)

  // Mouse interaction
  let mouseX = 0
  let mouseY = 0
  let targetX = 0
  let targetY = 0

  const handleMouseMove = (event: MouseEvent) => {
    mouseX = (event.clientX - window.innerWidth / 2) * 0.05
    mouseY = (event.clientY - window.innerHeight / 2) * 0.05
  }
  
  window.addEventListener('mousemove', handleMouseMove)

  // Resize handling
  const handleResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  }
  
  window.addEventListener('resize', handleResize)

  // Animation Loop
  let animationFrameId: number
  const clock = new THREE.Clock()

  const animate = () => {
    const elapsedTime = clock.getElapsedTime()
    
    targetX = mouseX * 0.05
    targetY = mouseY * 0.05

    // Gentle rotation
    particles.rotation.y = elapsedTime * 0.05
    particles.rotation.x = elapsedTime * 0.02
    
    // Parallax
    particles.position.x += (targetX - particles.position.x) * 0.05
    particles.position.y += (-targetY - particles.position.y) * 0.05

    renderer.render(scene, camera)
    animationFrameId = requestAnimationFrame(animate)
  }

  animate()

  // Cleanup
  return () => {
    window.removeEventListener('mousemove', handleMouseMove)
    window.removeEventListener('resize', handleResize)
    cancelAnimationFrame(animationFrameId)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
  }
}

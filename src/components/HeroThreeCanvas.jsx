import { useRef, useEffect } from 'react'
import * as THREE from 'three'

export default function HeroThreeCanvas() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const W = mount.clientWidth
    const H = mount.clientHeight

    // ── Renderer ──────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // ── Scene & Camera ─────────────────────────────────────────
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000)
    camera.position.z = 5

    // ── Planet image as a large background mesh ────────────────
    const textureLoader = new THREE.TextureLoader()
    const planetTexture = textureLoader.load('/hero-planet.png')

    // Full-screen quad for the planet image
    const bgGeo = new THREE.PlaneGeometry(16, 9)
    const bgMat = new THREE.MeshBasicMaterial({
      map: planetTexture,
      transparent: true,
      opacity: 1,
    })
    const bgMesh = new THREE.Mesh(bgGeo, bgMat)
    bgMesh.position.z = -3
    scene.add(bgMesh)

    // ── Atmospheric glow ring ──────────────────────────────────
    const glowGeo = new THREE.TorusGeometry(4.2, 0.35, 32, 120)
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x88aaff,
      transparent: true,
      opacity: 0.12,
    })
    const glowRing = new THREE.Mesh(glowGeo, glowMat)
    glowRing.rotation.x = Math.PI * 0.35
    glowRing.position.y = -1.5
    glowRing.position.z = -1
    scene.add(glowRing)

    // ── Bright arc line (the limb glow) ────────────────────────
    const arcPoints = []
    for (let i = 0; i <= 120; i++) {
      const angle = Math.PI + (i / 120) * Math.PI
      const r = 4.22
      arcPoints.push(new THREE.Vector3(
        Math.cos(angle) * r,
        Math.sin(angle) * r * 0.38,
        0
      ))
    }
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints)
    const arcMat = new THREE.LineBasicMaterial({
      color: 0xaaccff,
      transparent: true,
      opacity: 0.55,
    })
    const arcLine = new THREE.Line(arcGeo, arcMat)
    arcLine.position.y = -0.3
    arcLine.position.z = 0.5
    scene.add(arcLine)

    // ── Floating star particles ────────────────────────────────
    const starCount = 600
    const starPositions = new Float32Array(starCount * 3)
    const starSizes = new Float32Array(starCount)

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3]     = (Math.random() - 0.5) * 20
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 12
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1
      starSizes[i] = Math.random() * 2.5 + 0.5
    }

    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    starGeo.setAttribute('size', new THREE.BufferAttribute(starSizes, 1))

    const starMat = new THREE.PointsMaterial({
      color: 0xddeeff,
      size: 0.04,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // ── Orbital dust ring ──────────────────────────────────────
    const dustCount = 200
    const dustPos = new Float32Array(dustCount * 3)
    for (let i = 0; i < dustCount; i++) {
      const angle = (i / dustCount) * Math.PI * 2
      const r = 4.2 + (Math.random() - 0.5) * 0.4
      dustPos[i * 3]     = Math.cos(angle) * r
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 0.1
      dustPos[i * 3 + 2] = Math.sin(angle) * r * 0.18
    }

    const dustGeo = new THREE.BufferGeometry()
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3))

    const dustMat = new THREE.PointsMaterial({
      color: 0x8899ff,
      size: 0.025,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
    })
    const dustRing = new THREE.Points(dustGeo, dustMat)
    dustRing.rotation.x = Math.PI * 0.35
    dustRing.position.y = -1.5
    dustRing.position.z = -0.5
    scene.add(dustRing)

    // ── Lens flare glow (sprite) ───────────────────────────────
    const flareMat = new THREE.SpriteMaterial({
      color: 0xbbddff,
      transparent: true,
      opacity: 0.18,
    })
    const flare = new THREE.Sprite(flareMat)
    flare.scale.set(6, 3, 1)
    flare.position.set(0, 1.8, 0.2)
    scene.add(flare)

    // ── Mouse parallax ────────────────────────────────────────
    const mouse = { x: 0, y: 0 }
    const onMouseMove = e => {
      mouse.x = (e.clientX / window.innerWidth  - 0.5) * 2
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    // ── Resize ────────────────────────────────────────────────
    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    // ── Animation loop ─────────────────────────────────────────
    let frameId
    let t = 0

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      t += 0.008

      // Slow camera drift with mouse parallax
      camera.position.x += (mouse.x * 0.12 - camera.position.x) * 0.04
      camera.position.y += (-mouse.y * 0.06 - camera.position.y) * 0.04
      camera.lookAt(scene.position)

      // Pulsing glow ring
      glowRing.material.opacity = 0.08 + Math.sin(t * 1.2) * 0.05
      glowMat.color.setHSL(0.62 + Math.sin(t * 0.4) * 0.04, 0.7, 0.65)

      // Rotating dust ring
      dustRing.rotation.z = t * 0.08

      // Arc pulse
      arcMat.opacity = 0.45 + Math.sin(t * 1.8) * 0.15

      // Flare breathe
      flare.material.opacity = 0.12 + Math.sin(t * 0.9) * 0.06

      // Stars slow drift
      stars.rotation.z = t * 0.003
      starMat.opacity = 0.55 + Math.sin(t * 0.5) * 0.15

      // Subtle planet image float
      bgMesh.position.y = Math.sin(t * 0.4) * 0.06

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        overflow: 'hidden',
      }}
    />
  )
}

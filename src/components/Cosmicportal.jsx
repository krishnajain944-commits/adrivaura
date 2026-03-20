import { useRef, useEffect } from 'react'
import * as THREE from 'three'

export default function CosmicPortal() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const w = mount.clientWidth
    const h = mount.clientHeight

    // Scene
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // Black hole disk geometry
    const diskGeometry = new THREE.TorusGeometry(2, 0.8, 32, 200)
    const diskMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color('#8A2BE2') },
        color2: { value: new THREE.Color('#A855F7') },
        color3: { value: new THREE.Color('#6366f1') },
      },
      vertexShader: `
        varying vec2 vUv;
        varying float vAngle;
        void main() {
          vUv = uv;
          vAngle = atan(position.y, position.x);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color1;
        uniform vec3 color2;
        uniform vec3 color3;
        varying vec2 vUv;
        varying float vAngle;

        void main() {
          float angle = vAngle + time * 0.5;
          float normalized = mod(angle / (2.0 * 3.14159), 1.0);
          
          vec3 col = mix(color1, color2, normalized);
          col = mix(col, color3, sin(normalized * 3.14159) * 0.5);
          
          float alpha = 0.8 * (0.5 + 0.5 * sin(normalized * 6.28 + time));
          float edgeFade = smoothstep(0.0, 0.3, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
          
          gl_FragColor = vec4(col, alpha * edgeFade * 0.9);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
    })

    const disk = new THREE.Mesh(diskGeometry, diskMaterial)
    disk.rotation.x = Math.PI * 0.25
    scene.add(disk)

    // Inner dark sphere (black hole)
    const sphereGeo = new THREE.SphereGeometry(1.0, 64, 64)
    const sphereMat = new THREE.MeshBasicMaterial({ color: 0x000000 })
    const sphere = new THREE.Mesh(sphereGeo, sphereMat)
    scene.add(sphere)

    // Glow sphere
    const glowGeo = new THREE.SphereGeometry(1.4, 32, 32)
    const glowMat = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        glowColor: { value: new THREE.Color('#8A2BE2') },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 glowColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.6 - dot(vNormal, vec3(0,0,1.0)), 3.0);
          float pulse = 0.8 + 0.2 * sin(time * 2.0);
          gl_FragColor = vec4(glowColor, intensity * pulse * 0.7);
        }
      `,
      transparent: true,
      side: THREE.BackSide,
    })
    const glow = new THREE.Mesh(glowGeo, glowMat)
    scene.add(glow)

    // Particle ring
    const particleCount = 3000
    const positions = new Float32Array(particleCount * 3)
    const pColors = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2
      const radius = 2 + (Math.random() - 0.5) * 3.5
      const height = (Math.random() - 0.5) * 0.4
      const spread = Math.random() * 0.3

      positions[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * spread
      positions[i * 3 + 1] = height
      positions[i * 3 + 2] = Math.sin(angle) * radius + (Math.random() - 0.5) * spread

      // Purple to indigo colors
      const t = Math.random()
      pColors[i * 3] = 0.5 + t * 0.2
      pColors[i * 3 + 1] = 0.2 + t * 0.1
      pColors[i * 3 + 2] = 0.9
    }

    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3))

    const pMat = new THREE.PointsMaterial({
      size: 0.015,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    })

    const particleSystem = new THREE.Points(pGeo, pMat)
    particleSystem.rotation.x = Math.PI * 0.25
    scene.add(particleSystem)

    // Mouse interaction
    let mouseX = 0, mouseY = 0
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    // Resize
    const onResize = () => {
      const nw = mount.clientWidth
      const nh = mount.clientHeight
      camera.aspect = nw / nh
      camera.updateProjectionMatrix()
      renderer.setSize(nw, nh)
    }
    window.addEventListener('resize', onResize)

    let time = 0
    const animate = () => {
      const raf = requestAnimationFrame(animate)
      time += 0.008

      diskMaterial.uniforms.time.value = time
      glowMat.uniforms.time.value = time

      disk.rotation.z += 0.003
      particleSystem.rotation.z += 0.001

      // Subtle camera sway following mouse
      camera.position.x += (mouseX * 0.8 - camera.position.x) * 0.02
      camera.position.y += (mouseY * 0.4 - camera.position.y) * 0.02
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
      return raf
    }
    const raf = animate()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      mount.removeChild(renderer.domElement)
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
    />
  )
}
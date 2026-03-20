import { useEffect, useRef } from 'react'

export default function ParticleField({ theme }) {
  const canvasRef = useRef(null)
  const themeRef  = useRef(theme)

  useEffect(() => { themeRef.current = theme }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animFrame
    let particles = []
    let w, h

    const resize = () => {
      w = canvas.width  = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < 180; i++) {
      particles.push({
        x:            Math.random() * window.innerWidth,
        y:            Math.random() * window.innerHeight,
        r:            Math.random() * 1.5 + 0.2,
        vx:           (Math.random() - 0.5) * 0.08,
        vy:           (Math.random() - 0.5) * 0.08,
        alpha:        Math.random() * 0.7 + 0.1,
        twinkle:      Math.random() * Math.PI * 2,
        twinkleSpeed: 0.01 + Math.random() * 0.02,
        purple:       Math.random() > 0.7,
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const isLight = themeRef.current === 'light'

      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        p.twinkle += p.twinkleSpeed

        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        const a = p.alpha * (0.5 + 0.5 * Math.sin(p.twinkle))

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)

        if (p.purple) {
          // In light mode use deeper purple with lower opacity so it's subtle
          ctx.fillStyle = isLight
            ? `rgba(124, 58, 237, ${a * 0.35})`
            : `rgba(168, 85, 247, ${a})`
        } else {
          ctx.fillStyle = isLight
            ? `rgba(91, 33, 182, ${a * 0.15})`
            : `rgba(255, 255, 255, ${a * 0.6})`
        }
        ctx.fill()

        if (p.r > 1.2 && p.purple) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2)
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3)
          grad.addColorStop(0, isLight
            ? `rgba(124,58,237,${a * 0.15})`
            : `rgba(168,85,247,${a * 0.4})`)
          grad.addColorStop(1, 'transparent')
          ctx.fillStyle = grad
          ctx.fill()
        }
      })

      animFrame = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animFrame)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}
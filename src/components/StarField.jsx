import { useRef, useEffect } from 'react'

export default function StarField({ darkMode }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!darkMode) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animId
    let stars = []
    let nebulae = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      init()
    }

    const init = () => {
      stars = Array.from({ length: 280 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.2,
        alpha: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.2 + 0.03,
        twinkleOffset: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.025 + 0.008,
        bright: Math.random() > 0.85,
      }))

      nebulae = Array.from({ length: 6 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.8,
        rx: Math.random() * 260 + 120,
        ry: Math.random() * 140 + 60,
        alpha: Math.random() * 0.045 + 0.01,
        hue: Math.random() * 50 + 265,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      nebulae.forEach(n => {
        ctx.save()
        ctx.translate(n.x, n.y)
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, n.rx)
        grad.addColorStop(0, `hsla(${n.hue}, 80%, 55%, ${n.alpha * 2})`)
        grad.addColorStop(0.5, `hsla(${n.hue}, 70%, 40%, ${n.alpha})`)
        grad.addColorStop(1, 'transparent')
        ctx.scale(1, n.ry / n.rx)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(0, 0, n.rx, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      stars.forEach(s => {
        s.twinkleOffset += s.twinkleSpeed
        const flicker = s.alpha * (0.55 + 0.45 * Math.sin(s.twinkleOffset))

        if (s.bright) {
          ctx.save()
          ctx.globalAlpha = flicker * 0.5
          ctx.strokeStyle = `rgba(220, 190, 255, ${flicker})`
          ctx.lineWidth = 0.5
          ctx.beginPath()
          ctx.moveTo(s.x - 5, s.y)
          ctx.lineTo(s.x + 5, s.y)
          ctx.moveTo(s.x, s.y - 5)
          ctx.lineTo(s.x, s.y + 5)
          ctx.stroke()
          ctx.restore()
        }

        if (s.r > 1.0) {
          const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 5)
          halo.addColorStop(0, `rgba(190, 140, 255, ${flicker * 0.3})`)
          halo.addColorStop(1, 'transparent')
          ctx.fillStyle = halo
          ctx.beginPath()
          ctx.arc(s.x, s.y, s.r * 5, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(230, 210, 255, ${flicker})`
        ctx.fill()

        s.y += s.speed
        if (s.y > canvas.height + 5) {
          s.y = -5
          s.x = Math.random() * canvas.width
        }
      })

      animId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [darkMode])

  if (!darkMode) return null

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.9 }}
    />
  )
}

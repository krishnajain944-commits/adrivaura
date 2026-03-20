import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const trailsRef = useRef([])
  const posRef = useRef({ x: 0, y: 0 })
  const velRef = useRef({ x: 0, y: 0 })
  const prevPosRef = useRef({ x: 0, y: 0 })
  const angleRef = useRef(0)
  const frameRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    // Create trail dots
    const trailCount = 12
    const container = document.body
    const trails = []

    for (let i = 0; i < trailCount; i++) {
      const dot = document.createElement('div')
      dot.style.cssText = `
        position: fixed;
        width: ${Math.max(3, 10 - i * 0.7)}px;
        height: ${Math.max(3, 10 - i * 0.7)}px;
        border-radius: 50%;
        pointer-events: none;
        z-index: 99997;
        transform: translate(-50%, -50%);
        background: radial-gradient(circle, rgba(168, 85, 247, ${0.8 - i * 0.06}), transparent);
        box-shadow: 0 0 ${6 - i * 0.4}px rgba(168, 85, 247, ${0.6 - i * 0.04});
        top: 0; left: 0;
        transition: opacity 0.1s;
      `
      container.appendChild(dot)
      trails.push({ el: dot, x: 0, y: 0 })
    }
    trailsRef.current = trails

    const onMove = (e) => {
      const x = e.clientX
      const y = e.clientY
      velRef.current = {
        x: x - prevPosRef.current.x,
        y: y - prevPosRef.current.y
      }
      prevPosRef.current = { x, y }
      posRef.current = { x, y }
    }

    const animate = () => {
      const { x, y } = posRef.current
      const { x: vx, y: vy } = velRef.current

      if (cursor) {
        cursor.style.left = x + 'px'
        cursor.style.top = y + 'px'

        // Rotate rocket based on velocity
        const speed = Math.sqrt(vx * vx + vy * vy)
        if (speed > 1) {
          const targetAngle = Math.atan2(vy, vx) * (180 / Math.PI) + 90
          angleRef.current += (targetAngle - angleRef.current) * 0.2
        }
        cursor.style.transform = `translate(-50%, -50%) rotate(${angleRef.current}deg) scale(${1 + speed * 0.02})`
      }

      // Update trails with lag
      const tArr = trailsRef.current
      if (tArr.length > 0) {
        tArr[0].x += (x - tArr[0].x) * 0.35
        tArr[0].y += (y - tArr[0].y) * 0.35

        for (let i = 1; i < tArr.length; i++) {
          tArr[i].x += (tArr[i - 1].x - tArr[i].x) * 0.5
          tArr[i].y += (tArr[i - 1].y - tArr[i].y) * 0.5
          tArr[i].el.style.left = tArr[i].x + 'px'
          tArr[i].el.style.top = tArr[i].y + 'px'
        }
        tArr[0].el.style.left = tArr[0].x + 'px'
        tArr[0].el.style.top = tArr[0].y + 'px'
      }

      frameRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    frameRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(frameRef.current)
      trails.forEach(t => t.el.remove())
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '28px',
        height: '28px',
        pointerEvents: 'none',
        zIndex: 99999,
        transform: 'translate(-50%, -50%)',
        fontSize: '24px',
        lineHeight: 1,
        filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.9))',
      }}
    >
      🚀
    </div>
  )
}
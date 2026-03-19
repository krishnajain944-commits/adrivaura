import { useRef, useEffect } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const trailRef = useRef(null)
  const rotRef = useRef(0)
  const lastPos = useRef({ x: -100, y: -100 })
  const isHovering = useRef(false)

  useEffect(() => {
    const cursor = cursorRef.current
    const trail = trailRef.current
    if (!cursor || !trail) return

    const onMouseMove = e => {
      const dx = e.clientX - lastPos.current.x
      const dy = e.clientY - lastPos.current.y

      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        rotRef.current = Math.atan2(dy, dx) * (180 / Math.PI) + 90
        lastPos.current = { x: e.clientX, y: e.clientY }
      }

      cursor.style.left = `${e.clientX}px`
      cursor.style.top = `${e.clientY}px`
      cursor.style.transform = `translate(-50%, -50%) rotate(${rotRef.current}deg) scale(${isHovering.current ? 1.45 : 1})`

      trail.style.left = `${e.clientX}px`
      trail.style.top = `${e.clientY}px`
    }

    const onEnter = () => {
      isHovering.current = true
      cursor.style.filter = 'drop-shadow(0 0 14px #C084FC) drop-shadow(0 0 28px #7C3AED)'
    }

    const onLeave = () => {
      isHovering.current = false
      cursor.style.filter = 'drop-shadow(0 0 6px #A855F7)'
    }

    const bindHoverTargets = () => {
      document.querySelectorAll('a, button, [role="button"], input, select, textarea, label').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }

    document.addEventListener('mousemove', onMouseMove)
    bindHoverTargets()

    const observer = new MutationObserver(bindHoverTargets)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div
        ref={trailRef}
        className="fixed pointer-events-none z-[9998]"
        style={{
          left: -100,
          top: -100,
          width: 36,
          height: 36,
          borderRadius: '50%',
          border: '1px solid rgba(168, 85, 247, 0.4)',
          transform: 'translate(-50%, -50%)',
          transition: 'left 0.12s ease, top 0.12s ease',
          background: 'radial-gradient(circle, rgba(168,85,247,0.06), transparent)',
        }}
      />
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[9999]"
        style={{
          left: -100,
          top: -100,
          transform: 'translate(-50%, -50%)',
          filter: 'drop-shadow(0 0 6px #A855F7)',
          transition: 'filter 0.2s ease, transform 0.06s linear',
          willChange: 'transform',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 1 C12 1 7 8 7 17 L9 19 L12 20 L15 19 L17 17 C17 8 12 1 12 1Z" fill="#A855F7" stroke="#C084FC" strokeWidth="0.6"/>
          <path d="M9 19 L7 24 L12 22 L17 24 L15 19" fill="#7C3AED"/>
          <circle cx="12" cy="11" r="2.5" fill="white" opacity="0.9"/>
          <circle cx="12" cy="11" r="1.2" fill="#E9D5FF"/>
          <path d="M7 17 L4 21 L7 20 Z" fill="#9333EA" opacity="0.7"/>
          <path d="M17 17 L20 21 L17 20 Z" fill="#9333EA" opacity="0.7"/>
        </svg>
      </div>
    </>
  )
}

import { useRef } from 'react'
import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', glow = false, delay = 0 }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width  / 2
    const cy = rect.height / 2
    const rotateX = ((y - cy) / cy) * -7
    const rotateY = ((x - cx) / cx) *  7

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`
    if (glow) {
      card.style.boxShadow = '0 20px 60px rgba(138,43,226,0.25), 0 0 30px rgba(168,85,247,0.15), inset 0 1px 0 rgba(255,255,255,0.10)'
      card.style.borderColor = 'rgba(168,85,247,0.35)'
    }
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform  = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)'
    card.style.boxShadow  = ''
    card.style.borderColor = ''
  }

  return (
    <motion.div
      ref={cardRef}
      className={`glass transition-all duration-300 ${className}`}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  )
}
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ServiceCard({ svc, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: 'easeOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(168, 85, 247, 0.1)' : 'var(--card-bg)',
        border: `1px solid ${hovered ? 'rgba(168, 85, 247, 0.5)' : 'var(--border-subtle)'}`,
        borderRadius: 20,
        padding: 32,
        backdropFilter: 'blur(12px)',
        transform: hovered ? 'translateY(-10px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 24px 60px rgba(168, 85, 247, 0.22), 0 0 40px rgba(168, 85, 247, 0.1)'
          : '0 4px 20px rgba(0,0,0,0.15)',
        transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {hovered && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 2,
          background: 'linear-gradient(90deg, transparent, #A855F7, transparent)',
        }} />
      )}

      <div style={{
        position: 'absolute', top: 20, right: 20,
        background: 'rgba(168, 85, 247, 0.1)',
        border: '1px solid rgba(168, 85, 247, 0.2)',
        borderRadius: 50, padding: '3px 10px',
        fontFamily: '"Rajdhani", sans-serif',
        fontWeight: 600, fontSize: '0.72rem',
        letterSpacing: '0.08em', color: 'var(--accent)',
      }}>
        {svc.tag}
      </div>

      <div style={{
        fontSize: '2.2rem', marginBottom: 18, display: 'inline-block',
        transform: hovered ? 'scale(1.25) rotate(8deg)' : 'scale(1) rotate(0deg)',
        filter: hovered ? 'drop-shadow(0 0 10px rgba(168, 85, 247, 0.7))' : 'none',
        transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s',
      }}>
        {svc.icon}
      </div>

      <h3 style={{
        fontFamily: '"Orbitron", sans-serif',
        fontWeight: 700, fontSize: '0.95rem',
        letterSpacing: '0.05em',
        color: hovered ? '#A855F7' : 'var(--text-primary)',
        marginBottom: 12, transition: 'color 0.3s',
      }}>
        {svc.title}
      </h3>

      <p style={{
        color: 'var(--text-muted)',
        fontFamily: '"Rajdhani", sans-serif',
        fontSize: '0.9rem', lineHeight: 1.75,
      }}>
        {svc.desc}
      </p>

      {hovered && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{
            marginTop: 18, color: 'var(--accent)',
            fontFamily: '"Rajdhani", sans-serif',
            fontWeight: 700, fontSize: '0.82rem', letterSpacing: '0.12em',
          }}
        >
          EXPLORE SERVICE →
        </motion.div>
      )}
    </motion.div>
  )
}

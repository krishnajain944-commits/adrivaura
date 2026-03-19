import { motion } from 'framer-motion'

export default function FadeInSection({ children, delay = 0, direction = 'up' }) {
  const yStart = direction === 'up' ? 40 : direction === 'down' ? -40 : 0
  const xStart = direction === 'left' ? 40 : direction === 'right' ? -40 : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: yStart, x: xStart }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  )
}

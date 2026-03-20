import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('forming') // forming, loaded, exit

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(() => setPhase('loaded'), 200)
          setTimeout(() => {
            setPhase('exit')
            setTimeout(onComplete, 800)
          }, 800)
          return 100
        }
        return p + Math.random() * 4 + 1
      })
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {phase !== 'exit' && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#05070D]"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* Portal rings */}
          <div className="relative w-64 h-64 flex items-center justify-center mb-12">
            {/* Outer glow */}
            <div className="absolute inset-0 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(138,43,226,0.15) 0%, transparent 70%)' }} />

            {/* Animated rings */}
            {[0, 1, 2, 3].map(i => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-purple-500/30"
                style={{
                  width: `${100 + i * 30}px`,
                  height: `${100 + i * 30}px`,
                }}
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.6, 0.2, 0.6],
                  borderColor: [
                    'rgba(168,85,247,0.4)',
                    'rgba(138,43,226,0.1)',
                    'rgba(168,85,247,0.4)'
                  ]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: 'easeInOut'
                }}
              />
            ))}

            {/* Core portal */}
            <motion.div
              className="relative w-24 h-24 rounded-full"
              style={{
                background: 'radial-gradient(circle, #A855F7 0%, #8A2BE2 40%, #4c1d95 70%, transparent 100%)',
              }}
              animate={{
                scale: [0.8, 1.1, 0.8],
                boxShadow: [
                  '0 0 20px rgba(168,85,247,0.5), 0 0 60px rgba(138,43,226,0.3)',
                  '0 0 40px rgba(168,85,247,0.8), 0 0 100px rgba(138,43,226,0.5)',
                  '0 0 20px rgba(168,85,247,0.5), 0 0 60px rgba(138,43,226,0.3)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Inner vortex */}
              <motion.div
                className="absolute inset-2 rounded-full"
                style={{ background: 'conic-gradient(from 0deg, transparent, rgba(168,85,247,0.3), transparent)' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              <div className="absolute inset-4 rounded-full bg-[#05070D]" />
            </motion.div>
          </div>

          {/* Brand name */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="font-display text-3xl font-bold tracking-[0.3em] gradient-text mb-2">
              ADRIVAURA
            </h1>
            <p className="font-mono text-xs tracking-[0.4em] text-purple-400/60 uppercase">
              Initializing Dimension...
            </p>
          </motion.div>

          {/* Progress bar */}
          <div className="w-64">
            <div className="flex justify-between mb-2">
              <span className="font-mono text-xs text-purple-400/60">Loading</span>
              <span className="font-mono text-xs text-purple-400">{Math.min(100, Math.round(progress))}%</span>
            </div>
            <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #8A2BE2, #A855F7, #6366f1)',
                  boxShadow: '0 0 10px rgba(168,85,247,0.8)',
                  width: `${progress}%`
                }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>

          {/* Particles around loader */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-purple-400/40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 0.8, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
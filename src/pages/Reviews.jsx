import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import GlassCard from '../components/Glasscard'
import AnimatedCounter from '../components/Animatedcounter'

const testimonials = [
  {
    name: 'Marcus Chen',      role: 'CEO, NovaTech Solutions',    initials: 'MC', color: '#8A2BE2', rating: 5,
    quote: 'ADRIVAURA didn\'t just run our campaigns — they transformed our entire go-to-market approach. The result was 21x revenue growth in 18 months. I genuinely don\'t know where we\'d be without them.',
    result: '21x Revenue Growth',
  },
  {
    name: 'Isabelle Fontaine', role: 'Founder, Lumière Beauty',   initials: 'IF', color: '#A855F7', rating: 5,
    quote: 'The launch they orchestrated for us was nothing short of spectacular. Sold out in 72 hours, 14 million impressions in the first week. They understood luxury positioning better than any agency I\'ve ever worked with.',
    result: 'Sold Out in 72hrs',
  },
  {
    name: 'Priya Nair',        role: 'CMO, Orbis Fintech',        initials: 'PN', color: '#6366f1', rating: 5,
    quote: 'Getting to 500,000 users with a sub-dollar CAC felt like a fantasy. ADRIVAURA made it reality. Their growth hacking methodology is unlike anything in the market — truly proprietary.',
    result: '500K Users @ $0.83 CAC',
  },
  {
    name: 'James Thornton',    role: 'Head of Growth, Apex Wellness', initials: 'JT', color: '#7C3AED', rating: 5,
    quote: 'Our SEO was an afterthought. They turned it into our #1 acquisition channel in 6 months. 380% traffic growth, 47 #1 rankings — and those rankings are holding over a year later.',
    result: '380% Traffic Increase',
  },
  {
    name: 'Sofia Ramirez',     role: 'VP Marketing, Solaris Electric', initials: 'SR', color: '#9333EA', rating: 5,
    quote: 'The TikTok strategy they built for us was visionary. 2.1 million followers, nearly a billion views — and most importantly, a 4x increase in test drives from the exact demographic we needed.',
    result: '2.1M TikTok Followers',
  },
  {
    name: 'David Kim',         role: 'Managing Partner, ClearPath Legal', initials: 'DK', color: '#8B5CF6', rating: 5,
    quote: 'We went from 1.8x to 8.4x ROAS on Google Ads. That\'s not an optimisation — it\'s a miracle. The team\'s depth of knowledge in competitive legal advertising is exceptional.',
    result: '8.4x Google Ads ROAS',
  },
  {
    name: 'Anika Patel',       role: 'Founder, GreenRoot Foods',  initials: 'AP', color: '#A855F7', rating: 5,
    quote: 'From zero presence to category leader in under a year. ADRIVAURA\'s integrated approach — brand, content, paid — created compounding effects we\'re still benefiting from today.',
    result: 'Category Market Leader',
  },
  {
    name: 'Thomas Weber',      role: 'CTO, Hexagon SaaS',         initials: 'TW', color: '#8A2BE2', rating: 5,
    quote: 'What separates ADRIVAURA is they actually understand technology products. The messaging they developed for us spoke directly to developers and CTOs — our core buyers. Lead quality went through the roof.',
    result: '6x Lead Quality Score',
  },
]

const overallStats = [
  { val: '500',  s: '+', label: 'Satisfied Clients' },
  { val: '98',   s: '%', label: 'Client Retention' },
  { val: '49',   s: '/5', label: 'Average Rating' },
  { val: '1200', s: '+', label: '5-Star Reviews' },
]

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)
  const timerRef = useRef(null)

  const next = () => setCurrent(c => (c + 1) % testimonials.length)
  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)

  useEffect(() => {
    if (autoPlay) timerRef.current = setInterval(next, 5000)
    return () => clearInterval(timerRef.current)
  }, [autoPlay, current])

  const pauseAndNavigate = (fn) => {
    setAutoPlay(false); fn()
    setTimeout(() => setAutoPlay(true), 8000)
  }

  const t = testimonials[current]

  return (
    <div className="min-h-screen pt-28">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <motion.div className="text-center mb-12"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag mb-6 inline-block">Client Love</span>
            <h1 className="font-display font-extrabold text-5xl md:text-7xl gradient-text mb-6">
              Don't Take<br />Our Word for It
            </h1>
            <p className="font-body text-xl max-w-2xl mx-auto"
              style={{ color: 'var(--text-secondary)' }}>
              Hear from the brands whose trajectories we've permanently altered.
            </p>
          </motion.div>

          {/* Stats bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {overallStats.map(({ val, s, label }, i) => (
              <motion.div key={label} className="glass p-5 rounded-2xl text-center"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}>
                <div className="font-display font-extrabold text-3xl gradient-text mb-1">
                  <AnimatedCounter target={val} suffix={s} />
                </div>
                <div className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>{label}</div>
              </motion.div>
            ))}
          </div>

          {/* Main carousel */}
          <div className="relative max-w-4xl mx-auto mb-16">
            <div className="relative overflow-hidden rounded-3xl">
              <AnimatePresence mode="wait">
                <motion.div key={current} className="glass-strong p-10 md:p-14"
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}>

                  {/* BG glow */}
                  <div className="absolute inset-0 rounded-3xl pointer-events-none"
                    style={{ background: `radial-gradient(ellipse at 30% 30%, ${t.color}10 0%, transparent 60%)` }} />

                  <div className="relative z-10">
                    {/* Quote icon */}
                    <div className="mb-8">
                      <Quote size={48} style={{ color: t.color, opacity: 0.3 }} />
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} className="fill-current" style={{ color: t.color }} />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="font-body text-lg md:text-xl leading-relaxed mb-8 italic"
                      style={{ color: 'var(--text-primary)' }}>
                      "{t.quote}"
                    </blockquote>

                    <div className="flex items-center justify-between flex-wrap gap-4">
                      {/* Author */}
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-display font-bold text-white flex-shrink-0"
                          style={{ background: `linear-gradient(135deg, ${t.color}60, ${t.color}30)`, border: `1px solid ${t.color}40` }}>
                          {t.initials}
                        </div>
                        <div>
                          <div className="font-display font-semibold" style={{ color: 'var(--text-primary)' }}>{t.name}</div>
                          <div className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>{t.role}</div>
                        </div>
                      </div>

                      {/* Result badge */}
                      <div className="glass px-4 py-2 rounded-xl">
                        <div className="font-mono text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>KEY RESULT</div>
                        <div className="font-display font-bold text-sm" style={{ color: t.color }}>{t.result}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-6 mt-8">
              <button className="w-11 h-11 glass rounded-full flex items-center justify-center transition-all hover:border-purple-500/40"
                style={{ color: 'var(--text-secondary)' }}
                onClick={() => pauseAndNavigate(prev)}>
                <ChevronLeft size={18} />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => pauseAndNavigate(() => setCurrent(i))}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width: i === current ? '24px' : '6px',
                      height: '6px',
                      background: i === current
                        ? 'linear-gradient(90deg, #8A2BE2, #A855F7)'
                        : 'var(--border-subtle)',
                    }} />
                ))}
              </div>

              <button className="w-11 h-11 glass rounded-full flex items-center justify-center transition-all hover:border-purple-500/40"
                style={{ color: 'var(--text-secondary)' }}
                onClick={() => pauseAndNavigate(next)}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Grid of mini reviews */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {testimonials.slice(0, 4).map((tm, i) => (
              <GlassCard key={tm.name} glow delay={i * 0.08} className="p-5 group">
                <div className="flex gap-1 mb-3">
                  {[...Array(tm.rating)].map((_, j) => (
                    <Star key={j} size={12} className="fill-current" style={{ color: tm.color }} />
                  ))}
                </div>
                <p className="font-body text-xs leading-relaxed mb-4 italic line-clamp-3"
                  style={{ color: 'var(--text-secondary)' }}>
                  "{tm.quote.substring(0, 100)}..."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center font-display font-bold text-xs text-white flex-shrink-0"
                    style={{ background: `${tm.color}30`, border: `1px solid ${tm.color}40` }}>
                    {tm.initials}
                  </div>
                  <div>
                    <div className="font-display font-semibold text-xs" style={{ color: 'var(--text-primary)' }}>{tm.name}</div>
                    <div className="font-body text-xs truncate" style={{ color: 'var(--text-muted)' }}>{tm.role}</div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

        </div>
      </section>
    </div>
  )
}
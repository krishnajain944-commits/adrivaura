import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SERVICES } from '../data'
import FadeInSection from '../components/FadeInSection'
import SectionHeader from '../components/SectionHeader'
import ServiceCard from '../components/ServiceCard'
import HeroThreeCanvas from '../components/HeroThreeCanvas'

const STATS = [
  { value: '150+', label: 'Brands Served'         },
  { value: '340%', label: 'Average ROI'            },
  { value: '50M+', label: 'Impressions Generated'  },
  { value: '98%',  label: 'Client Retention'       },
]

export default function HomePage({ darkMode }) {
  const navigate = useNavigate()

  return (
    <div>

      {/* ─── HERO SECTION ─────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
        style={{ paddingTop: 90 }}
      >
        {/* Three.js animated planet banner */}
        <HeroThreeCanvas />

        {/* Dark overlay so text stays readable */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 1,
          background: 'linear-gradient(to bottom, rgba(5,7,13,0.45) 0%, rgba(5,7,13,0.25) 40%, rgba(5,7,13,0.65) 100%)',
          pointerEvents: 'none',
        }} />

        <div className="grid-overlay absolute inset-0 opacity-20" style={{ zIndex: 1 }} />

        {/* Hero content */}
        <div className="relative max-w-5xl mx-auto" style={{ zIndex: 10 }}>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full mb-8"
            style={{
              background: 'rgba(168, 85, 247, 0.08)',
              border: '1px solid rgba(168, 85, 247, 0.28)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#A855F7', boxShadow: '0 0 8px #A855F7', display: 'inline-block', animation: 'planetPulse 2s ease-in-out infinite' }} />
            <span style={{ fontFamily: '"Rajdhani", sans-serif', fontWeight: 600, fontSize: '0.82rem', letterSpacing: '0.18em', color: 'var(--text-muted)' }}>
              PREMIUM DIGITAL MARKETING AGENCY
            </span>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#A855F7', boxShadow: '0 0 8px #A855F7', display: 'inline-block', animation: 'planetPulse 2s ease-in-out infinite 0.5s' }} />
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ fontFamily: '"Orbitron", sans-serif', fontWeight: 900, lineHeight: 1.08, marginBottom: 24 }}
          >
            <span style={{
              display: 'block', fontSize: 'clamp(2.4rem, 7vw, 6.5rem)',
              background: 'linear-gradient(135deg, #FFFFFF 0%, #EDE9FE 45%, #C4B5FD 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Innovating Tomorrow.
            </span>
            <span style={{
              display: 'block', fontSize: 'clamp(2.4rem, 7vw, 6.5rem)',
              background: 'linear-gradient(135deg, #A855F7 0%, #7C3AED 55%, #4C1D95 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              filter: 'drop-shadow(0 0 35px rgba(168, 85, 247, 0.55))',
            }}>
              Building Today.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.7 }}
            style={{
              fontFamily: '"Rajdhani", sans-serif', fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'var(--text-muted)', maxWidth: 600, margin: '0 auto 44px',
              lineHeight: 1.85,
            }}
          >
            We engineer digital growth that transcends every boundary — data-driven strategies,
            stunning creatives, and measurable results from another orbit entirely.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-5"
          >
            <motion.button
              onClick={() => navigate('/contact')}
              className="btn-primary"
              whileTap={{ scale: 0.95 }}
              style={{ padding: '17px 42px', fontSize: '0.85rem' }}
            >
              Get Started
            </motion.button>
            <motion.button
              onClick={() => navigate('/portfolio')}
              className="btn-secondary"
              whileTap={{ scale: 0.95 }}
              style={{ padding: '17px 42px', fontSize: '0.85rem' }}
            >
              View Work
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          style={{ position: 'absolute', bottom: 28, left: '50%', zIndex: 10 }}
        >
          <div style={{
            width: 26, height: 42, borderRadius: 13,
            border: '2px solid rgba(168, 85, 247, 0.35)',
            display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 7,
          }}>
            <div style={{
              width: 4, height: 9, background: '#A855F7', borderRadius: 2,
              animation: 'scrollDotAnim 2s ease-in-out infinite',
              boxShadow: '0 0 6px rgba(168, 85, 247, 0.8)',
            }} />
          </div>
        </motion.div>
      </section>

      {/* ─── STATS SECTION ─────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {STATS.map((stat, i) => (
              <FadeInSection key={i} delay={i * 0.1}>
                <div className="text-center p-7 rounded-2xl" style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border-accent)',
                  backdropFilter: 'blur(12px)',
                  position: 'relative', overflow: 'hidden',
                }}>
                  <div style={{
                    position: 'absolute', top: 0, left: '20%', right: '20%', height: 1,
                    background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.4), transparent)',
                  }} />
                  <div style={{
                    fontFamily: '"Orbitron", sans-serif', fontWeight: 900,
                    fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                    background: 'linear-gradient(135deg, #A855F7, #E9D5FF)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    marginBottom: 6,
                  }}>
                    {stat.value}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.82rem', letterSpacing: '0.08em' }}>
                    {stat.label}
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES PREVIEW ──────────────────────────────────── */}
      <section className="py-10 px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            label="What We Do"
            title="Services That"
            highlight="Orbit Results"
            subtitle="Six verticals of digital excellence. One integrated engine for unstoppable growth."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.slice(0, 3).map((svc, i) => (
              <ServiceCard key={i} svc={svc} index={i} />
            ))}
          </div>

          <FadeInSection delay={0.3}>
            <div className="text-center mt-10">
              <motion.button
                onClick={() => navigate('/services')}
                whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(168,85,247,0.3)' }}
                whileTap={{ scale: 0.96 }}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(168, 85, 247, 0.4)',
                  color: 'var(--accent)',
                  padding: '13px 34px', borderRadius: 50,
                  fontFamily: '"Orbitron", sans-serif', fontWeight: 700,
                  fontSize: '0.78rem', letterSpacing: '0.15em',
                  transition: 'all 0.3s',
                }}
              >
                VIEW ALL 6 SERVICES →
              </motion.button>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ─── CTA BANNER ────────────────────────────────────────── */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <FadeInSection>
            <div className="rounded-3xl p-14 text-center relative overflow-hidden" style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.18) 0%, rgba(168,85,247,0.08) 100%)',
              border: '1px solid rgba(168, 85, 247, 0.28)',
              backdropFilter: 'blur(20px)',
            }}>
              <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                background: 'radial-gradient(circle at 50% -20%, rgba(168,85,247,0.25), transparent 65%)',
              }} />
              <div style={{ position: 'absolute', top: 20, left: 20, display: 'flex', gap: 5 }}>
                {[0, 1, 2].map(i => <div key={i} className="star-dot" style={{ animationDelay: `${i * 0.3}s` }} />)}
              </div>
              <div style={{ position: 'absolute', bottom: 20, right: 20, display: 'flex', gap: 5 }}>
                {[0, 1, 2].map(i => <div key={i} className="star-dot" style={{ animationDelay: `${i * 0.5}s` }} />)}
              </div>

              <h2 style={{
                fontFamily: '"Orbitron", sans-serif', fontWeight: 900,
                fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)',
                color: 'var(--text-primary)', marginBottom: 16, position: 'relative',
              }}>
                Ready to Launch Your Brand?
              </h2>
              <p style={{
                color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif',
                fontSize: '1.1rem', position: 'relative',
                maxWidth: 520, margin: '0 auto 36px',
              }}>
                Let's build something extraordinary together. Your growth orbit starts with a single conversation.
              </p>
              <motion.button
                onClick={() => navigate('/contact')}
                className="btn-primary"
                whileTap={{ scale: 0.95 }}
                style={{ padding: '17px 48px', fontSize: '0.88rem', position: 'relative' }}
              >
                Start Your Journey
              </motion.button>
            </div>
          </FadeInSection>
        </div>
      </section>

    </div>
  )
}

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { REVIEWS } from '../data'
import SectionHeader from '../components/SectionHeader'
import FadeInSection from '../components/FadeInSection'

function ReviewCard({ rev, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.09, duration: 0.6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(168, 85, 247, 0.1)' : 'var(--card-bg)',
        border: `1px solid ${hovered ? 'rgba(168, 85, 247, 0.45)' : 'var(--border-accent)'}`,
        borderRadius: 20, padding: 28,
        backdropFilter: 'blur(12px)',
        transform: `translateY(${hovered ? -8 : 0}px) rotate(${hovered ? (index % 2 === 0 ? 0.4 : -0.4) : 0}deg)`,
        boxShadow: hovered ? '0 24px 60px rgba(168, 85, 247, 0.22)' : '0 4px 20px rgba(0,0,0,0.1)',
        transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {hovered && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: 'linear-gradient(90deg, transparent, #A855F7, transparent)',
        }} />
      )}

      <div style={{ display: 'flex', gap: 4, marginBottom: 14 }}>
        {Array.from({ length: rev.rating }).map((_, i) => (
          <span key={i} style={{
            color: 'var(--accent)', fontSize: '0.9rem',
            filter: hovered ? 'drop-shadow(0 0 6px rgba(168, 85, 247, 0.9))' : 'none',
            transition: `filter 0.3s ease ${i * 0.05}s`,
          }}>★</span>
        ))}
      </div>

      <div style={{
        position: 'absolute', top: 18, right: 22,
        fontFamily: 'Georgia, serif', fontSize: '4rem',
        color: 'rgba(168, 85, 247, 0.12)', lineHeight: 1, userSelect: 'none',
      }}>"</div>

      <p style={{
        color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif',
        fontSize: '0.93rem', lineHeight: 1.8, marginBottom: 20, fontStyle: 'italic',
      }}>
        "{rev.text}"
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 46, height: 46, borderRadius: '50%', flexShrink: 0,
          background: 'linear-gradient(135deg, #7C3AED, #A855F7)',
          boxShadow: hovered ? '0 0 18px rgba(168, 85, 247, 0.65)' : '0 0 10px rgba(168, 85, 247, 0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: '"Orbitron", sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.8rem',
          transition: 'box-shadow 0.3s',
          border: `2px solid ${hovered ? 'rgba(168, 85, 247, 0.6)' : 'rgba(168, 85, 247, 0.25)'}`,
        }}>
          {rev.avatar}
        </div>
        <div>
          <p style={{ fontFamily: '"Orbitron", sans-serif', color: 'var(--text-primary)', fontSize: '0.8rem', fontWeight: 700, marginBottom: 2 }}>
            {rev.name}
          </p>
          <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.8rem' }}>
            {rev.role}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function ReviewsPage() {
  const [featuredIdx, setFeaturedIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setFeaturedIdx(i => (i + 1) % REVIEWS.length), 4500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div style={{ paddingTop: 96, minHeight: '100vh' }}>
      <div className="max-w-6xl mx-auto px-6 pb-24">

        <SectionHeader
          label="Client Reviews"
          title="Trusted by"
          highlight="Innovators"
          subtitle="150+ brands have experienced the ADRIVAURA difference. Here's what they say about their journey."
        />

        {/* Global rating stats */}
        <FadeInSection>
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            {[
              { val: '5.0',  label: 'Average Rating', stars: true },
              { val: '150+', label: 'Happy Clients'               },
              { val: '98%',  label: 'Would Recommend'             },
            ].map((item, i) => (
              <div key={i} className="text-center px-8 py-5 rounded-2xl" style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-accent)',
                backdropFilter: 'blur(12px)',
                minWidth: 150,
              }}>
                {item.stars && (
                  <div style={{ display: 'flex', gap: 3, justifyContent: 'center', marginBottom: 6 }}>
                    {[1,2,3,4,5].map(s => (
                      <span key={s} style={{ color: 'var(--accent)', fontSize: '1.1rem', filter: 'drop-shadow(0 0 4px rgba(168,85,247,0.7))' }}>★</span>
                    ))}
                  </div>
                )}
                <div style={{ fontFamily: '"Orbitron", sans-serif', fontWeight: 900, fontSize: '1.8rem', color: 'var(--accent)' }}>
                  {item.val}
                </div>
                <div style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.82rem', marginTop: 4 }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </FadeInSection>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-20">
          {REVIEWS.map((rev, i) => <ReviewCard key={i} rev={rev} index={i} />)}
        </div>

        {/* Featured rotating carousel */}
        <FadeInSection>
          <div className="rounded-3xl overflow-hidden" style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.14), rgba(168,85,247,0.06))',
            border: '1px solid rgba(168, 85, 247, 0.25)',
            backdropFilter: 'blur(24px)',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 2,
              background: 'linear-gradient(90deg, transparent, #A855F7, transparent)',
            }} />

            <div className="p-12 text-center">
              <p className="section-label" style={{ marginBottom: 24 }}>Featured Testimonial</p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={featuredIdx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.45 }}
                >
                  <div style={{ fontSize: '5rem', color: 'rgba(168,85,247,0.2)', fontFamily: 'Georgia, serif', lineHeight: 1, marginBottom: 8 }}>"</div>

                  <p style={{
                    fontFamily: '"Rajdhani", sans-serif',
                    fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                    color: 'var(--text-primary)', lineHeight: 1.85,
                    maxWidth: 720, margin: '0 auto 36px', fontStyle: 'italic', opacity: 0.9,
                  }}>
                    {REVIEWS[featuredIdx].text}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
                    <div style={{
                      width: 60, height: 60, borderRadius: '50%',
                      background: 'linear-gradient(135deg, #7C3AED, #A855F7)',
                      boxShadow: '0 0 28px rgba(168, 85, 247, 0.55)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: '"Orbitron", sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem',
                      border: '2px solid rgba(168, 85, 247, 0.4)',
                    }}>
                      {REVIEWS[featuredIdx].avatar}
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <p style={{ fontFamily: '"Orbitron", sans-serif', color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 700 }}>
                        {REVIEWS[featuredIdx].name}
                      </p>
                      <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.85rem' }}>
                        {REVIEWS[featuredIdx].role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Dot navigation */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 32 }}>
                {REVIEWS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setFeaturedIdx(i)}
                    style={{
                      width: i === featuredIdx ? 28 : 8, height: 8,
                      borderRadius: 4, border: 'none',
                      background: i === featuredIdx ? 'var(--accent)' : 'rgba(168, 85, 247, 0.25)',
                      transition: 'all 0.35s ease',
                      boxShadow: i === featuredIdx ? '0 0 12px rgba(168, 85, 247, 0.65)' : 'none',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </FadeInSection>

      </div>
    </div>
  )
}

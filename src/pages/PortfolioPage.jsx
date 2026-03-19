import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { PORTFOLIO } from '../data'
import SectionHeader from '../components/SectionHeader'
import FadeInSection from '../components/FadeInSection'

const FILTERS = ['All', 'Performance Marketing', 'Social Media', 'SEO', 'Content Strategy', 'Video Production', 'Graphic Design']

export default function PortfolioPage() {
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredItems = activeFilter === 'All'
    ? PORTFOLIO
    : PORTFOLIO.filter(p => p.tag === activeFilter)

  return (
    <div style={{ paddingTop: 96, minHeight: '100vh' }}>
      <div className="max-w-6xl mx-auto px-6 pb-24">

        <SectionHeader
          label="Case Studies"
          title="Results That"
          highlight="Speak"
          subtitle="Real brands. Real growth. Real numbers from another dimension of digital performance."
        />

        {/* Filter buttons */}
        <FadeInSection>
          <div className="flex flex-wrap gap-3 justify-center mb-14">
            {FILTERS.map(f => (
              <motion.button
                key={f}
                onClick={() => setActiveFilter(f)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  padding: '8px 20px', borderRadius: 50,
                  fontFamily: '"Rajdhani", sans-serif', fontWeight: 600, fontSize: '0.82rem',
                  letterSpacing: '0.06em', transition: 'all 0.3s',
                  background: activeFilter === f ? 'linear-gradient(135deg, #7C3AED, #A855F7)' : 'rgba(168, 85, 247, 0.05)',
                  border: `1px solid ${activeFilter === f ? 'transparent' : 'rgba(168, 85, 247, 0.2)'}`,
                  color: activeFilter === f ? '#fff' : 'var(--text-muted)',
                  boxShadow: activeFilter === f ? '0 0 22px rgba(168, 85, 247, 0.45)' : 'none',
                }}
              >
                {f}
              </motion.button>
            ))}
          </div>
        </FadeInSection>

        {/* Portfolio cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <AnimatePresence mode="sync">
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.client}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.07, duration: 0.45 }}
                whileHover={{ y: -10, boxShadow: '0 24px 60px rgba(168, 85, 247, 0.2)' }}
                style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 20, padding: 28,
                  backdropFilter: 'blur(12px)',
                  transition: 'transform 0.35s ease, box-shadow 0.35s ease',
                  position: 'relative', overflow: 'hidden',
                }}
              >
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                  background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
                }} />

                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 style={{ fontFamily: '"Orbitron", sans-serif', color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 700, marginBottom: 4 }}>
                      {item.client}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.78rem' }}>
                      {item.industry}
                    </p>
                  </div>
                  <span style={{
                    background: 'rgba(168, 85, 247, 0.1)',
                    border: '1px solid rgba(168, 85, 247, 0.25)',
                    color: 'var(--accent)', padding: '4px 12px', borderRadius: 50,
                    fontFamily: '"Rajdhani", sans-serif', fontSize: '0.72rem', fontWeight: 600, whiteSpace: 'nowrap',
                  }}>
                    {item.tag}
                  </span>
                </div>

                <div style={{
                  background: 'rgba(168, 85, 247, 0.07)',
                  border: '1px solid rgba(168, 85, 247, 0.15)',
                  borderRadius: 12, padding: '14px 18px', marginBottom: 18,
                }}>
                  <p style={{ fontFamily: '"Orbitron", sans-serif', color: item.color, fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>
                    {item.result}
                  </p>
                  <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.85rem' }}>
                    {item.metric}
                  </p>
                </div>

                <div style={{ color: 'var(--accent)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.12em' }}>
                  VIEW CASE STUDY →
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <FadeInSection>
          <div className="text-center">
            <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', marginBottom: 24, fontSize: '1rem' }}>
              Ready to write your own success story?
            </p>
            <motion.button
              onClick={() => navigate('/contact')}
              className="btn-primary"
              whileTap={{ scale: 0.96 }}
              style={{ padding: '17px 50px', fontSize: '0.88rem' }}
            >
              Let's Make History
            </motion.button>
          </div>
        </FadeInSection>

      </div>
    </div>
  )
}

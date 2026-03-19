import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const FOOTER_SERVICES = [
  'Video Editing',
  'Graphic Design',
  'Performance Marketing',
  'SEO Optimization',
  'Social Media',
  'Content Strategy',
]

const FOOTER_LINKS = [
  { label: 'About Us',  path: '/about'     },
  { label: 'Our Work',  path: '/portfolio' },
  { label: 'Reviews',   path: '/reviews'   },
  { label: 'Contact',   path: '/contact'   },
]

const CONTACT_INFO = [
  { icon: '📧', value: 'hello@adrivaura.com' },
  { icon: '📱', value: '+91 98765 43210'     },
  { icon: '📍', value: 'Jaipur, India'       },
]

const SOCIAL_LINKS = ['𝕏', 'IN', 'IG', 'YT']

export default function Footer({ darkMode }) {
  const navigate = useNavigate()

  const linkStyle = {
    display: 'block',
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    fontFamily: '"Rajdhani", sans-serif',
    fontSize: '0.9rem',
    marginBottom: 10,
    transition: 'color 0.2s',
    textAlign: 'left',
    cursor: 'pointer',
    padding: 0,
  }

  return (
    <footer style={{
      background: darkMode ? '#030508' : '#F0E8FF',
      borderTop: '1px solid rgba(168, 85, 247, 0.12)',
      padding: '70px 24px 32px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: 0, left: '15%', right: '15%', height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.5), transparent)',
      }} />

      <div style={{ position: 'absolute', top: 30, right: 30, display: 'flex', gap: 6 }}>
        {[1, 2, 3].map(i => (
          <div key={i} className="star-dot" style={{ animationDelay: `${i * 0.4}s` }} />
        ))}
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">

          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div style={{
                width: 34, height: 34, borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 35%, #C084FC, #7C3AED, #3B0764)',
                boxShadow: '0 0 20px rgba(168, 85, 247, 0.55)',
              }} />
              <span style={{
                fontFamily: '"Orbitron", sans-serif',
                fontWeight: 800, fontSize: '1rem', letterSpacing: '0.18em',
                background: 'linear-gradient(135deg, var(--text-primary), var(--accent))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                ADRIVAURA
              </span>
            </div>

            <p style={{
              color: 'var(--text-muted)',
              fontFamily: '"Rajdhani", sans-serif',
              fontSize: '0.95rem', lineHeight: 1.9,
              maxWidth: 340, marginBottom: 24,
            }}>
              Marketing Beyond Limits. We architect digital growth ecosystems that launch brands into new stratospheres of success.
            </p>

            <div className="flex gap-3">
              {SOCIAL_LINKS.map(s => (
                <motion.div
                  key={s}
                  whileHover={{ scale: 1.15 }}
                  style={{
                    width: 38, height: 38, borderRadius: '50%',
                    background: 'rgba(168, 85, 247, 0.07)',
                    border: '1px solid rgba(168, 85, 247, 0.22)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--accent)',
                    fontFamily: '"Rajdhani", sans-serif',
                    fontWeight: 700, fontSize: '0.7rem',
                    letterSpacing: '0.05em',
                    transition: 'all 0.25s',
                    cursor: 'pointer',
                  }}
                >
                  {s}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Services column */}
          <div className="md:col-span-3">
            <h4 className="section-label" style={{ marginBottom: 18 }}>Services</h4>
            {FOOTER_SERVICES.map(s => (
              <button
                key={s}
                onClick={() => navigate('/services')}
                style={linkStyle}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Company column */}
          <div className="md:col-span-2">
            <h4 className="section-label" style={{ marginBottom: 18 }}>Company</h4>
            {FOOTER_LINKS.map(item => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                style={linkStyle}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Contact column */}
          <div className="md:col-span-2">
            <h4 className="section-label" style={{ marginBottom: 18 }}>Contact</h4>
            {CONTACT_INFO.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 12 }}>
                <span style={{ fontSize: '0.85rem' }}>{c.icon}</span>
                <span style={{
                  color: 'var(--text-muted)',
                  fontFamily: '"Rajdhani", sans-serif',
                  fontSize: '0.85rem', lineHeight: 1.5,
                }}>
                  {c.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="glow-divider" style={{ marginBottom: 28 }} />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p style={{
            color: 'var(--text-faint)',
            fontFamily: '"Rajdhani", sans-serif', fontSize: '0.82rem',
          }}>
            © 2025 ADRIVAURA. All rights reserved. Crafted with precision.
          </p>
          <p style={{
            fontFamily: '"Orbitron", sans-serif',
            fontSize: '0.65rem', letterSpacing: '0.3em',
            color: 'rgba(168, 85, 247, 0.5)',
          }}>
            MARKETING BEYOND LIMITS
          </p>
        </div>
      </div>
    </footer>
  )
}

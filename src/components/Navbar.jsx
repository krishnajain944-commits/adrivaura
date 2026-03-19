import { useState, useEffect } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { path: '/',          label: 'Home'     },
  { path: '/services',  label: 'Services' },
  { path: '/about',     label: 'About'    },
  { path: '/portfolio', label: 'Work'     },
  { path: '/reviews',   label: 'Reviews'  },
  { path: '/contact',   label: 'Contact'  },
]

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      style={{
        background: scrolled
          ? darkMode ? 'rgba(5, 7, 13, 0.88)' : 'rgba(243, 238, 255, 0.88)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(24px) saturate(1.4)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(168, 85, 247, 0.12)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <motion.button
          onClick={() => navigate('/')}
          className="flex items-center gap-3"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          style={{ background: 'none', border: 'none' }}
        >
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 35%, #C084FC, #7C3AED, #3B0764)',
            boxShadow: '0 0 22px rgba(168, 85, 247, 0.65)',
            flexShrink: 0, position: 'relative',
          }}>
            <div style={{
              position: 'absolute', inset: 4, borderRadius: '50%',
              background: 'radial-gradient(circle at 40% 30%, rgba(255,255,255,0.3), transparent)',
            }} />
          </div>
          <span style={{
            fontFamily: '"Orbitron", sans-serif',
            fontWeight: 800, fontSize: '1.05rem', letterSpacing: '0.18em',
            background: darkMode
              ? 'linear-gradient(135deg, #FFFFFF 0%, #E9D5FF 50%, #A855F7 100%)'
              : 'linear-gradient(135deg, #1A0533, #7C3AED)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            ADRIVAURA
          </span>
        </motion.button>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              style={({ isActive }) => ({
                background: 'none', border: 'none', textDecoration: 'none',
                fontFamily: '"Rajdhani", sans-serif',
                fontWeight: 600, fontSize: '0.875rem',
                letterSpacing: '0.1em', textTransform: 'uppercase',
                color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                transition: 'color 0.25s ease',
                position: 'relative', padding: '4px 0', display: 'block',
              })}
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      style={{
                        position: 'absolute', bottom: -2, left: 0, right: 0, height: 2,
                        background: 'linear-gradient(90deg, transparent, #A855F7, transparent)',
                        borderRadius: 2,
                        display: 'block',
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right side controls */}
        <div className="hidden md:flex items-center gap-3">
          <motion.button
            onClick={() => setDarkMode(!darkMode)}
            whileHover={{ scale: 1.1, rotate: 15 }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'rgba(168, 85, 247, 0.08)',
              border: '1px solid rgba(168, 85, 247, 0.25)',
              fontSize: '1rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.3s',
            }}
          >
            {darkMode ? '☀️' : '🌙'}
          </motion.button>

          <motion.button
            onClick={() => navigate('/contact')}
            className="btn-primary"
            whileTap={{ scale: 0.95 }}
            style={{ padding: '10px 26px', fontSize: '0.78rem' }}
          >
            Launch Project
          </motion.button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: 'none', border: 'none',
            color: 'var(--text-primary)', fontSize: '1.4rem',
          }}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 rounded-2xl overflow-hidden"
            style={{
              background: darkMode ? 'rgba(11, 15, 26, 0.96)' : 'rgba(243, 238, 255, 0.96)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(168, 85, 247, 0.18)',
            }}
          >
            <div className="p-4">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    style={({ isActive }) => ({
                      display: 'block', textDecoration: 'none',
                      padding: '12px 16px', borderRadius: 12,
                      background: isActive ? 'rgba(168, 85, 247, 0.1)' : 'transparent',
                      fontFamily: '"Rajdhani", sans-serif',
                      fontWeight: 600, fontSize: '1rem',
                      color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                      letterSpacing: '0.08em',
                      marginBottom: 4,
                    })}
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}

              <div className="flex items-center gap-3 mt-4 pt-4" style={{ borderTop: '1px solid rgba(168,85,247,0.1)' }}>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  style={{
                    width: 38, height: 38, borderRadius: '50%',
                    background: 'rgba(168, 85, 247, 0.08)',
                    border: '1px solid rgba(168, 85, 247, 0.25)',
                    fontSize: '1rem',
                  }}
                >
                  {darkMode ? '☀️' : '🌙'}
                </button>
                <button
                  onClick={() => navigate('/contact')}
                  className="btn-primary flex-1"
                  style={{ padding: '10px', fontSize: '0.78rem' }}
                >
                  Launch Project
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

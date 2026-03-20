import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X } from 'lucide-react'

const links = [
  { label: 'Home',     path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About',    path: '/about' },
  { label: 'Blog',     path: '/blog' },
  { label: 'Reviews',  path: '/reviews' },
  { label: 'Contact',  path: '/contact' },
]

export default function Navbar({ theme, setTheme }) {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const location                  = useLocation()
  const isLight                   = theme === 'light'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  /* derived bg colours based on theme + scroll */
  const navBg = scrolled
    ? (isLight ? 'rgba(244,243,255,0.94)' : 'rgba(5,7,13,0.88)')
    : (isLight ? 'rgba(244,243,255,0.55)' : 'rgba(5,7,13,0.40)')

  const navBorder = scrolled
    ? 'rgba(168,85,247,0.22)'
    : (isLight ? 'rgba(138,43,226,0.10)' : 'rgba(255,255,255,0.05)')

  const navShadow = scrolled ? '0 8px 40px rgba(138,43,226,0.14)' : 'none'

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-16 py-4"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
      >
        <div
          className="max-w-7xl mx-auto flex items-center justify-between rounded-2xl px-6 py-3 transition-all duration-500"
          style={{
            background:        navBg,
            backdropFilter:    'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border:            `1px solid ${navBorder}`,
            boxShadow:         navShadow,
          }}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600"
                style={{ animation: 'pulseGlow 3s ease-in-out infinite' }} />
              <div className="absolute inset-1 rounded-full flex items-center justify-center"
                style={{ background: 'var(--bg-primary)', transition: 'background 0.5s' }}>
                <div className="w-2 h-2 rounded-full bg-purple-400" />
              </div>
            </div>
            <span className="font-display font-bold text-lg tracking-wider gradient-text">
              ADRIVAURA
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(({ label, path }) => {
              const active = location.pathname === path
              return (
                <Link key={path} to={path} className="relative group px-4 py-2">
                  <span
                    className="font-body text-sm font-medium transition-colors"
                    style={{
                      color: active
                        ? '#A855F7'
                        : (isLight ? 'rgba(13,11,31,0.60)' : 'rgba(255,255,255,0.60)'),
                    }}
                  >
                    {label}
                  </span>

                  {/* Active underline */}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300"
                    style={{
                      width: active ? '60%' : '0%',
                      background: 'linear-gradient(90deg,#8A2BE2,#A855F7)',
                      boxShadow: '0 0 8px rgba(168,85,247,0.8)',
                    }} />

                  {/* Hover underline */}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                    style={{
                      width: '60%',
                      background: 'linear-gradient(90deg,#8A2BE2,#A855F7)',
                      boxShadow: '0 0 8px rgba(168,85,247,0.8)',
                    }} />
                </Link>
              )
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
              className="w-9 h-9 rounded-full glass flex items-center justify-center transition-colors hover:text-purple-400"
              style={{ color: 'var(--text-secondary)' }}
            >
              {isLight ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <Link to="/contact" className="hidden md:block btn-primary text-sm py-2 px-5">
              Get Started
            </Link>

            {/* Mobile burger */}
            <button
              onClick={() => setMenuOpen(v => !v)}
              className="md:hidden w-9 h-9 rounded-full glass flex items-center justify-center"
              style={{ color: 'var(--text-secondary)' }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 backdrop-blur-xl"
              style={{ background: isLight ? 'rgba(244,243,255,0.95)' : 'rgba(5,7,13,0.95)' }}
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              className="absolute top-20 left-4 right-4 glass-strong p-6 space-y-2"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
            >
              {links.map(({ label, path }, i) => (
                <motion.div key={path}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.07 }}>
                  <Link
                    to={path}
                    className="block py-3 px-4 rounded-xl font-display font-medium text-lg transition-all"
                    style={{
                      color: location.pathname === path ? '#A855F7' : 'var(--text-primary)',
                      background: location.pathname === path ? 'rgba(168,85,247,0.08)' : 'transparent',
                    }}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}

              <div className="pt-2">
                <Link to="/contact" className="btn-primary w-full text-center block">
                  Get Started →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
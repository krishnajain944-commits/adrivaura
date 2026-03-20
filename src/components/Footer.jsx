import { Link } from 'react-router-dom'
import { ArrowRight, Twitter, Linkedin, Instagram, Youtube, MapPin } from 'lucide-react'

const navLinks = {
  Company: [
    { label: 'About',    path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Blog',     path: '/blog' },
    { label: 'Reviews',  path: '/reviews' },
    { label: 'Contact',  path: '/contact' },
  ],
  Services: [
    { label: 'Graphic Designing',     path: '/services' },
    { label: 'Video Editing',         path: '/services' },
    { label: 'Social Media Marketing',path: '/services' },
    { label: 'Performance Marketing', path: '/services' },
    { label: 'SEO & Content',         path: '/services' },
  ],
}

const socials = [
  { icon: Twitter,   href: '#', label: 'Twitter' },
  { icon: Linkedin,  href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube,   href: '#', label: 'YouTube' },
]

/* Coordinates: 24.6237967, 73.7086363 — Udaipur, Rajasthan */
const LAT = 24.6237967
const LNG = 73.7086363
const MAP_URL = `https://www.openstreetmap.org/export/embed.html?bbox=${LNG - 0.01}%2C${LAT - 0.008}%2C${LNG + 0.01}%2C${LAT + 0.008}&layer=mapnik&marker=${LAT}%2C${LNG}`
const GMAPS_URL = `https://www.google.com/maps?q=${LAT},${LNG}`

export default function Footer() {
  return (
    <footer
      className="relative z-10 pt-16 pb-8 px-6 md:px-16 lg:px-24 transition-colors duration-500"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto">

        {/* ── Main grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 mb-16">

          {/* Brand + socials — col 1–3 */}
          <div className="col-span-2 md:col-span-3">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600"
                  style={{ animation: 'pulseGlow 3s ease-in-out infinite' }} />
                <div className="absolute inset-1 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--bg-primary)' }}>
                  <div className="w-2 h-2 rounded-full bg-purple-400" />
                </div>
              </div>
              <span className="font-display font-bold text-lg tracking-wider gradient-text">ADRIVAURA</span>
            </Link>
            <p className="font-body text-sm leading-relaxed mb-6"
              style={{ color: 'var(--text-muted)' }}>
              Freshly launched in 2026. Digital marketing from another dimension. We build brands that dominate.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-9 h-9 glass rounded-xl flex items-center justify-center transition-all hover:text-purple-400"
                  style={{ color: 'var(--text-muted)' }}>
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav links — col 4–7 */}
          {Object.entries(navLinks).map(([category, items]) => (
            <div key={category} className="col-span-1 md:col-span-2">
              <h4 className="font-mono text-xs uppercase tracking-widest mb-5"
                style={{ color: 'var(--text-muted)' }}>{category}</h4>
              <ul className="space-y-3">
                {items.map(({ label, path }) => (
                  <li key={label}>
                    <Link to={path}
                      className="font-body text-sm transition-colors hover:text-purple-400"
                      style={{ color: 'var(--text-secondary)' }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter — col 8–9 */}
          <div className="col-span-2 md:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-widest mb-5"
              style={{ color: 'var(--text-muted)' }}>Stay in Orbit</h4>
            <p className="font-body text-sm mb-4"
              style={{ color: 'var(--text-muted)' }}>
              Weekly growth insights from our team.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 glass px-3 py-2 rounded-xl font-body text-sm outline-none min-w-0"
                style={{
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--glass-bg)',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(168,85,247,.5)'}
                onBlur={e => e.target.style.borderColor = 'var(--border-subtle)'}
              />
              <button
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg,#8A2BE2,#A855F7)' }}>
                <ArrowRight size={14} className="text-white" />
              </button>
            </div>
          </div>

          {/* Map — col 10–12 */}
          <div className="col-span-2 md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-widest mb-4 flex items-center gap-2"
              style={{ color: 'var(--text-muted)' }}>
              <MapPin size={11} className="text-purple-400" />
              Our Location
            </h4>

            {/* Map container */}
            <a
              href={GMAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
              title="Open in Google Maps"
            >
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  height: '160px',
                  border: '1px solid var(--border-subtle)',
                  transition: 'border-color .3s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(168,85,247,.45)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
              >
                {/* OpenStreetMap iframe */}
                <iframe
                  title="ADRIVAURA Location"
                  src={MAP_URL}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  style={{
                    display: 'block',
                    filter: 'saturate(0.5) brightness(0.75) hue-rotate(220deg)',
                    pointerEvents: 'none',
                    border: 'none',
                  }}
                />

                {/* Purple tint overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(135deg,rgba(138,43,226,.15) 0%,rgba(99,102,241,.08) 100%)',
                  }}
                />

                {/* Hover label */}
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ background: 'rgba(5,7,13,.55)', backdropFilter: 'blur(4px)' }}
                >
                  <span className="font-mono text-xs text-purple-400 flex items-center gap-2">
                    <MapPin size={12} /> Open in Google Maps
                  </span>
                </div>
              </div>
            </a>

            <p className="font-body text-xs mt-2 flex items-center gap-1"
              style={{ color: 'var(--text-muted)' }}>
              <MapPin size={10} className="text-purple-400 flex-shrink-0" />
              Udaipur, Rajasthan, India
            </p>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="h-px mb-6"
          style={{ background: 'linear-gradient(90deg,transparent,#8A2BE2,#A855F7,transparent)' }} />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
            © 2026 ADRIVAURA. All rights reserved. Launched with obsession.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(t => (
              <a key={t} href="#"
                className="font-mono text-xs transition-colors hover:text-purple-400"
                style={{ color: 'var(--text-faint)' }}>{t}</a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}
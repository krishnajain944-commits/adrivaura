import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import FadeInSection from '../components/FadeInSection'

const VALUES = [
  { icon: '🎯', title: 'Precision',   desc: 'Every strategy grounded in data. Every decision backed by measurable insight.' },
  { icon: '🚀', title: 'Innovation',  desc: 'We stay ahead of every platform shift so your brand always leads the orbit.' },
  { icon: '🤝', title: 'Partnership', desc: "Your success is our mission. We don't just work for you — we grow with you." },
  { icon: '✨', title: 'Excellence',  desc: 'We never settle for good when extraordinary is always within reach.' },
]

const TEAM = [
  { name: 'Aditya Verma',   role: 'Founder & CEO',        initials: 'AV', specialty: 'Growth Strategy' },
  { name: 'Riya Singhania', role: 'Creative Director',     initials: 'RS', specialty: 'Visual Design'   },
  { name: 'Karan Mehta',    role: 'Head of Performance',   initials: 'KM', specialty: 'Paid Campaigns'  },
  { name: 'Divya Sharma',   role: 'SEO & Content Lead',    initials: 'DS', specialty: 'Organic Growth'  },
]

const ABOUT_STATS = [
  { value: '5+',    label: 'Years in Orbit'   },
  { value: '150+',  label: 'Brands Launched'  },
  { value: '₹50Cr+', label: 'Revenue Driven'  },
  { value: '98%',   label: 'Retention Rate'   },
]

export default function AboutPage() {
  const navigate = useNavigate()

  return (
    <div style={{ paddingTop: 96, minHeight: '100vh' }}>
      <div className="max-w-6xl mx-auto px-6 pb-24">

        <SectionHeader
          label="About Us"
          title="We Are"
          highlight="ADRIVAURA"
          subtitle="Born from a bold vision to reimagine what digital marketing can achieve — ADRIVAURA is a premium agency that fuses creative brilliance with analytical precision to launch brands into new orbits of success."
        />

        {/* Story + Stats grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <FadeInSection direction="right">
            <p className="section-label" style={{ marginBottom: 16 }}>Our Story</p>
            <h2 style={{
              fontFamily: '"Orbitron", sans-serif', fontWeight: 800,
              fontSize: 'clamp(1.5rem, 3vw, 2.4rem)', color: 'var(--text-primary)',
              marginBottom: 24, lineHeight: 1.3,
            }}>
              Launched from a Bold<br />
              <span style={{ color: 'var(--accent)' }}>Idea in 2020</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '1rem', lineHeight: 1.9, marginBottom: 18 }}>
              ADRIVAURA was founded on one conviction: that most brands were leaving enormous
              potential untouched by treating digital marketing as a checkbox rather than a
              compounding growth engine.
            </p>
            <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '1rem', lineHeight: 1.9, marginBottom: 32 }}>
              We spent our first year obsessively studying what actually moves the needle —
              building frameworks that fuse creativity with data science. Today, those frameworks
              have generated ₹50Cr+ in measurable revenue for 150+ brands across India and beyond.
            </p>
            <motion.button
              onClick={() => navigate('/contact')}
              className="btn-primary"
              whileTap={{ scale: 0.96 }}
              style={{ padding: '14px 34px', fontSize: '0.8rem' }}
            >
              Work With Us
            </motion.button>
          </FadeInSection>

          <FadeInSection direction="left" delay={0.15}>
            <div className="rounded-3xl p-8" style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(168,85,247,0.05))',
              border: '1px solid rgba(168, 85, 247, 0.2)',
              backdropFilter: 'blur(20px)',
            }}>
              <div className="grid grid-cols-2 gap-5">
                {ABOUT_STATS.map((item, i) => (
                  <div key={i} className="text-center p-5 rounded-2xl" style={{
                    background: 'rgba(168, 85, 247, 0.07)',
                    border: '1px solid rgba(168, 85, 247, 0.15)',
                  }}>
                    <div style={{ fontFamily: '"Orbitron", sans-serif', fontWeight: 900, fontSize: '2rem', color: 'var(--accent)', marginBottom: 5 }}>
                      {item.value}
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.8rem' }}>
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>

        {/* Mission quote */}
        <FadeInSection>
          <div className="text-center p-14 rounded-3xl mb-24 relative overflow-hidden" style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(168,85,247,0.06))',
            border: '1px solid rgba(168, 85, 247, 0.22)',
          }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 0%, rgba(168,85,247,0.15), transparent 60%)' }} />
            <p className="section-label" style={{ marginBottom: 20, position: 'relative' }}>Our Mission</p>
            <h2 style={{
              fontFamily: '"Orbitron", sans-serif', fontWeight: 800,
              fontSize: 'clamp(1.1rem, 2.2vw, 1.7rem)',
              color: 'var(--text-primary)', maxWidth: 740, margin: '0 auto',
              lineHeight: 1.65, position: 'relative',
            }}>
              "To make every brand we touch unreachable by competitors — through relentless innovation,
              creative excellence, and growth that compounds month after month."
            </h2>
          </div>
        </FadeInSection>

        {/* Core values */}
        <SectionHeader label="Core Values" title="What" highlight="Drives Us" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {VALUES.map((v, i) => (
            <FadeInSection key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="p-7 rounded-2xl text-center"
                style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border-accent)',
                  backdropFilter: 'blur(10px)',
                  transition: 'transform 0.3s ease',
                }}
              >
                <div style={{ fontSize: '2.2rem', marginBottom: 16 }}>{v.icon}</div>
                <h3 style={{ fontFamily: '"Orbitron", sans-serif', color: 'var(--accent)', fontSize: '0.9rem', fontWeight: 700, marginBottom: 10 }}>
                  {v.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  {v.desc}
                </p>
              </motion.div>
            </FadeInSection>
          ))}
        </div>

        {/* Team */}
        <SectionHeader label="Our Team" title="The" highlight="Crew" subtitle="A tight-knit team of specialists obsessed with one thing: your growth." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, i) => (
            <FadeInSection key={i} delay={i * 0.1}>
              <motion.div whileHover={{ y: -8 }} className="p-7 rounded-2xl text-center card">
                <div style={{
                  width: 72, height: 72, borderRadius: '50%', margin: '0 auto 16px',
                  background: 'linear-gradient(135deg, #7C3AED, #A855F7)',
                  boxShadow: '0 0 24px rgba(168, 85, 247, 0.45)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: '"Orbitron", sans-serif', fontWeight: 700,
                  color: '#fff', fontSize: '1.1rem',
                }}>
                  {member.initials}
                </div>
                <h3 style={{ fontFamily: '"Orbitron", sans-serif', color: 'var(--text-primary)', fontSize: '0.85rem', fontWeight: 700, marginBottom: 5 }}>
                  {member.name}
                </h3>
                <p style={{ color: 'var(--accent)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.82rem', fontWeight: 600, marginBottom: 4 }}>
                  {member.role}
                </p>
                <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.8rem' }}>
                  {member.specialty}
                </p>
              </motion.div>
            </FadeInSection>
          ))}
        </div>

      </div>
    </div>
  )
}

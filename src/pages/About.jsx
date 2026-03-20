import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, Users, Rocket, Heart } from 'lucide-react'
import GlassCard from '../components/Glasscard'
import AnimatedCounter from '../components/Animatedcounter'

const team = [
  { name: 'Aryan Verma',  role: 'Founder & CEO',          tag: 'Growth Architect',  initials: 'AV', color: '#8A2BE2' },
  { name: 'Rhea Kapoor',  role: 'Chief Strategy Officer',  tag: 'Brand Visionary',   initials: 'RK', color: '#A855F7' },
  { name: 'Dev Sharma',   role: 'Head of Performance',     tag: 'Data Obsessed',     initials: 'DS', color: '#6366f1' },
  { name: 'Nadia Chen',   role: 'Creative Director',       tag: 'Visual Alchemist',  initials: 'NC', color: '#7C3AED' },
  { name: 'Omar Patel',   role: 'Head of Technology',      tag: 'AI Whisperer',      initials: 'OP', color: '#9333EA' },
  { name: 'Zara Ali',     role: 'Client Success Lead',     tag: 'Growth Partner',    initials: 'ZA', color: '#8B5CF6' },
]

const values = [
  { icon: Rocket, title: 'Audacity',   desc: 'We pursue impossible goals with relentless energy. Ordinary ambitions bore us.' },
  { icon: Award,  title: 'Excellence', desc: 'Every pixel, every word, every data point — crafted to an obsessive standard.' },
  { icon: Users,  title: 'Partnership',desc: 'Your success is literally our success. We build relationships, not transactions.' },
  { icon: Heart,  title: 'Integrity',  desc: 'We say what we mean, own our mistakes, and never sacrifice ethics for gains.' },
]

const milestones = [
  { year: '2019', event: 'ADRIVAURA founded in a co-working space with 2 people and a vision.' },
  { year: '2020', event: 'First $1M in managed ad spend. Survived the pandemic by going fully remote.' },
  { year: '2021', event: 'Expanded to 3 continents. Launched our proprietary AI analytics platform.' },
  { year: '2022', event: 'Crossed 200 clients. Named "Top 25 Digital Agencies" by Marketing Week.' },
  { year: '2023', event: '$1B+ in cumulative revenue driven for clients across 40+ industries.' },
  { year: '2024', event: 'Launched ADRIVAURA Labs — our internal R&D division for next-gen marketing tech.' },
]

export default function About() {
  return (
    <div className="min-h-screen pt-28">

      {/* ── Hero ── */}
      <section className="section-padding pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="tag mb-6 inline-block">Our Story</span>
              <h1 className="font-display font-extrabold text-5xl md:text-6xl leading-tight mb-6"
                style={{ color: 'var(--text-primary)' }}>
                Born to Push<br />
                <span className="gradient-text">Every Limit</span>
              </h1>
              <p className="font-body text-lg leading-relaxed mb-6"
                style={{ color: 'var(--text-secondary)' }}>
                ADRIVAURA was founded on a single belief: most marketing is average because most agencies
                settle for average. We don't.
              </p>
              <p className="font-body leading-relaxed mb-10"
                style={{ color: 'var(--text-muted)' }}>
                We're a team of strategists, creatives, data scientists, and technologists who combine art
                with algorithms to create marketing that moves mountains — and markets. Based globally,
                operating across 40+ industries, we treat every client engagement as a mission.
              </p>
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                Work With Us <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Stats panel */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {[
                { n: '500', s: '+', l: 'Brands Served',    sub: 'Across 40+ industries' },
                { n: '98',  s: '%', l: 'Retention Rate',   sub: 'Clients who stay' },
                { n: '50',  s: '+', l: 'Team Members',     sub: 'Global talent' },
                { n: '5',   s: '+', l: 'Years of Impact',  sub: 'Since 2019' },
              ].map(({ n, s, l, sub }, i) => (
                <GlassCard key={l} glow delay={i * 0.1} className="p-6 text-center">
                  <div className="font-display font-extrabold text-3xl gradient-text mb-1">
                    <AnimatedCounter target={n} suffix={s} />
                  </div>
                  <div className="font-display font-medium text-sm mb-1"
                    style={{ color: 'var(--text-primary)' }}>{l}</div>
                  <div className="font-body text-xs"
                    style={{ color: 'var(--text-muted)' }}>{sub}</div>
                </GlassCard>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="tag mb-4 inline-block">What We Stand For</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl gradient-text">Our Core Values</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <GlassCard key={title} glow delay={i * 0.1} className="p-7 group text-center">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-all group-hover:scale-110 group-hover:rotate-6"
                  style={{ background: 'rgba(138,43,226,0.15)', border: '1px solid rgba(168,85,247,0.25)' }}>
                  <Icon size={22} className="text-purple-400" />
                </div>
                <h3 className="font-display font-bold text-lg mb-3"
                  style={{ color: 'var(--text-primary)' }}>{title}</h3>
                <p className="font-body text-sm leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}>{desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-block">Our Journey</span>
            <h2 className="font-display font-bold text-4xl gradient-text">Five Years of Milestones</h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
              style={{ background: 'linear-gradient(to bottom, transparent, #8A2BE2, #A855F7, transparent)' }} />

            <div className="space-y-12">
              {milestones.map(({ year, event }, i) => (
                <motion.div
                  key={year}
                  className={`flex items-start gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex-1 text-right">
                    {i % 2 === 0 && (
                      <div className="glass p-5 rounded-2xl inline-block max-w-xs text-left">
                        <div className="font-display font-bold text-purple-400 text-lg mb-1">{year}</div>
                        <p className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>{event}</p>
                      </div>
                    )}
                  </div>
                  {/* Dot */}
                  <div className="flex-shrink-0 w-4 h-4 rounded-full border-2 border-purple-500 relative z-10 mt-4"
                    style={{ background: 'var(--bg-primary)', boxShadow: '0 0 12px rgba(168,85,247,0.6)' }} />
                  <div className="flex-1">
                    {i % 2 !== 0 && (
                      <div className="glass p-5 rounded-2xl inline-block max-w-xs">
                        <div className="font-display font-bold text-purple-400 text-lg mb-1">{year}</div>
                        <p className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>{event}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="tag mb-4 inline-block">The Minds Behind It</span>
            <h2 className="font-display font-bold text-4xl gradient-text mb-4">Meet the Team</h2>
            <p className="font-body max-w-xl mx-auto" style={{ color: 'var(--text-muted)' }}>
              A collective of obsessives, each world-class in their domain.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {team.map(({ name, role, tag, initials, color }, i) => (
              <GlassCard key={name} glow delay={i * 0.07} className="p-5 text-center group">
                <div
                  className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center font-display font-bold text-xl text-white transition-all group-hover:scale-105"
                  style={{ background: `linear-gradient(135deg, ${color}40, ${color}20)`, border: `1px solid ${color}40` }}
                >
                  {initials}
                </div>
                <div className="font-display font-semibold text-sm mb-0.5 truncate"
                  style={{ color: 'var(--text-primary)' }}>{name}</div>
                <div className="font-body text-xs mb-2 truncate"
                  style={{ color: 'var(--text-muted)' }}>{role}</div>
                <span className="inline-block px-2 py-0.5 rounded-full text-xs font-mono"
                  style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}>
                  {tag}
                </span>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
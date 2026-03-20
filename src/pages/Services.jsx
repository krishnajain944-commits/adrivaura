import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Palette, Video, Instagram, Zap, Search, FileText,
  ArrowRight, Check, Sparkles
} from 'lucide-react'
import { Link } from 'react-router-dom'
import GlassCard from '../components/Glasscard'

const services = [
  {
    icon: Palette,
    title: 'Graphic Designing',
    color: '#A855F7',
    tag: 'Visual Identity',
    desc: 'In 2026, your visuals are your first handshake. We craft scroll-stopping graphics — brand identities, social creatives, ad banners, and pitch decks — that make people stop, feel, and act.',
    features: [
      'Brand identity & logo systems',
      'Social media graphic templates',
      'Ad creatives for Meta, Google & TikTok',
      'Pitch decks & investor presentations',
      'Packaging & print design',
      'Motion graphics & animated assets',
    ],
    metric: '300+ brands designed',
    highlight: 'AI-assisted design sprints',
  },
  {
    icon: Video,
    title: 'Video Editing',
    color: '#8A2BE2',
    tag: 'Content Production',
    desc: 'Short-form video dominates every feed in 2026. Our editors transform raw footage into cinematic Reels, TikToks, YouTube Shorts, and brand films that rack up millions of views and drive real conversions.',
    features: [
      'Reels & TikTok short-form editing',
      'YouTube long-form production',
      'UGC-style ad video editing',
      'Brand films & documentaries',
      'Motion graphics & captions',
      'Colour grading & audio mastering',
    ],
    metric: '10M+ views generated',
    highlight: 'Same-day turnaround available',
  },
  {
    icon: Instagram,
    title: 'Social Media Marketing',
    color: '#7C3AED',
    tag: 'Community & Reach',
    desc: "We don't just post — we build communities. From Instagram to LinkedIn to emerging 2026 platforms, we create content ecosystems that grow your audience, build trust, and turn followers into buyers.",
    features: [
      'Full-channel social media management',
      'Content calendar & strategy',
      'Community management & DMs',
      'Influencer & creator collaborations',
      'Trend-jacking & viral content',
      'Analytics & monthly growth reports',
    ],
    metric: '2M+ followers grown',
    highlight: 'Platform-native strategies',
  },
  {
    icon: Zap,
    title: 'Performance Marketing',
    color: '#6366f1',
    tag: 'Paid Media & ROI',
    desc: 'Every rupee you spend should work harder. We run precision-engineered paid campaigns across Meta, Google, TikTok and programmatic networks — built on AI bidding, hyper-targeted audiences, and relentless optimisation.',
    features: [
      'Meta & Google Ads management',
      'TikTok & YouTube paid campaigns',
      'AI-powered bid optimisation',
      'Audience research & segmentation',
      'Landing page CRO',
      'Weekly ROAS reporting & scaling',
    ],
    metric: '8x average ROAS',
    highlight: 'AI-optimised ad delivery',
  },
  {
    icon: Search,
    title: 'SEO',
    color: '#9333EA',
    tag: 'Organic Growth',
    desc: 'In an AI-first search landscape, visibility is everything. We deploy technical SEO, AI-powered content clusters, and link-building strategies that put your brand on page one — and keep it there.',
    features: [
      'Technical SEO audits & fixes',
      'Keyword research & topical mapping',
      'AI-assisted content creation',
      'Link building & digital PR',
      'Core Web Vitals & speed optimisation',
      'Google Search Console management',
    ],
    metric: '420% avg traffic lift',
    highlight: 'AI Search (SGE) ready',
  },
  {
    icon: FileText,
    title: 'Content Strategy',
    color: '#8B5CF6',
    tag: 'Narrative & Authority',
    desc: 'Content is the long game — and we play it exceptionally well. We build editorial engines: blogs, newsletters, LinkedIn playbooks, and thought leadership content that compounds over time and positions you as the authority in your space.',
    features: [
      'Content strategy & editorial planning',
      'Blog writing & SEO articles',
      'LinkedIn & personal brand content',
      'Email newsletters & drip sequences',
      'Case studies & whitepapers',
      'Repurposing across all channels',
    ],
    metric: '5x engagement growth',
    highlight: 'Human + AI hybrid writing',
  },
]

const processSteps = [
  { n: '01', title: 'Discovery',  desc: 'Deep audit of your brand, audience, competitors, and goals in the 2026 landscape.' },
  { n: '02', title: 'Blueprint',  desc: 'A custom 90-day growth blueprint — channel mix, content plan, ad budget structure.' },
  { n: '03', title: 'Launch',     desc: 'Execute across every channel simultaneously with precision and speed.' },
  { n: '04', title: 'Optimise',   desc: 'Weekly data reviews — kill what doesn\'t work, double down on what does.' },
  { n: '05', title: 'Scale',      desc: 'Unlock compounding growth — more reach, more leads, lower cost over time.' },
]

export default function Services() {
  const [activeService, setActiveService] = useState(0)
  const active = services[activeService]
  const ActiveIcon = active.icon

  return (
    <div className="min-h-screen pt-28">

      {/* ── Header ── */}
      <section className="section-padding pb-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="tag mb-6 inline-block">
              <Sparkles size={11} /> Launched 2026
            </span>
            <h1 className="font-display font-extrabold text-5xl md:text-7xl gradient-text mb-6 leading-tight">
              Six Services.<br />Infinite Impact.
            </h1>
            <p className="font-body text-xl max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              ADRIVAURA launched in 2026 with one mission: give growing brands the same marketing firepower
              that industry giants use — without the agency overhead or the jargon.
            </p>
          </motion.div>

          {/* ── 6-service icon grid ── */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
            {services.map(({ icon: Icon, title, color, tag }, i) => (
              <motion.button
                key={title}
                className="glass p-5 rounded-2xl flex flex-col items-center gap-3 text-center group transition-all duration-300"
                style={{
                  border: activeService === i
                    ? `1px solid ${color}60`
                    : '1px solid var(--border-subtle)',
                  background: activeService === i
                    ? `linear-gradient(135deg, ${color}12, ${color}06)`
                    : 'var(--glass-bg)',
                  boxShadow: activeService === i
                    ? `0 0 24px ${color}25`
                    : 'none',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                onClick={() => setActiveService(i)}
                whileHover={{ y: -4, scale: 1.02 }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center transition-all group-hover:scale-110"
                  style={{ background: `${color}20`, border: `1px solid ${color}35` }}
                >
                  <Icon size={20} style={{ color }} />
                </div>
                <div>
                  <div className="font-display font-semibold text-xs leading-tight mb-0.5"
                    style={{ color: activeService === i ? color : 'var(--text-primary)' }}>
                    {title}
                  </div>
                  <div className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>{tag}</div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* ── Active service detail panel ── */}
          <motion.div
            key={activeService}
            className="glass-strong p-8 md:p-12 rounded-3xl relative overflow-hidden"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* BG tint */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{ background: `radial-gradient(ellipse at 20% 30%, ${active.color}10 0%, transparent 60%)` }} />

            <div className="relative z-10 grid md:grid-cols-2 gap-10 items-start">

              {/* Left: info */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${active.color}20`, border: `1px solid ${active.color}40` }}>
                    <ActiveIcon size={28} style={{ color: active.color }} />
                  </div>
                  <div>
                    <h2 className="font-display font-extrabold text-2xl" style={{ color: 'var(--text-primary)' }}>
                      {active.title}
                    </h2>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="font-mono text-xs font-bold" style={{ color: active.color }}>
                        {active.metric}
                      </span>
                      <span className="h-3 w-px" style={{ background: 'var(--border-subtle)' }} />
                      <span className="font-mono text-xs px-2 py-0.5 rounded-full"
                        style={{ background: `${active.color}15`, color: active.color, border: `1px solid ${active.color}30` }}>
                        ✦ {active.highlight}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="font-body leading-relaxed mb-8 text-base"
                  style={{ color: 'var(--text-secondary)' }}>
                  {active.desc}
                </p>

                <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                  Get a Free Strategy Call <ArrowRight size={16} />
                </Link>
              </div>

              {/* Right: feature list */}
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-widest mb-4"
                  style={{ color: 'var(--text-muted)' }}>What's Included</p>
                {active.features.map((f, i) => (
                  <motion.div
                    key={f}
                    className="flex items-center gap-3 glass px-4 py-3 rounded-xl"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: `${active.color}20` }}>
                      <Check size={11} style={{ color: active.color }} />
                    </div>
                    <span className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>{f}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── All 6 cards in expanded grid ── */}
      <section className="section-padding pt-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="tag mb-4 inline-block">Full Service Overview</span>
            <h2 className="font-display font-bold text-4xl gradient-text">Every Service, At a Glance</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, color, tag, desc, metric, highlight }, i) => (
              <GlassCard key={title} glow delay={i * 0.08} className="p-7 group cursor-pointer"
                onClick={() => {
                  setActiveService(i)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 group-hover:rotate-3"
                    style={{ background: `${color}20`, border: `1px solid ${color}35` }}>
                    <Icon size={22} style={{ color }} />
                  </div>
                  <span className="font-mono text-xs px-2.5 py-1 rounded-full"
                    style={{ background: `${color}12`, color, border: `1px solid ${color}25` }}>
                    {tag}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-lg mb-2 group-hover:gradient-text transition-all"
                  style={{ color: 'var(--text-primary)' }}>{title}</h3>
                <p className="font-body text-sm leading-relaxed mb-5"
                  style={{ color: 'var(--text-muted)' }}>{desc}</p>

                {/* Bottom */}
                <div className="flex items-center justify-between pt-4"
                  style={{ borderTop: '1px solid var(--border-subtle)' }}>
                  <div>
                    <div className="font-mono text-sm font-bold" style={{ color }}>{metric}</div>
                    <div className="font-body text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      ✦ {highlight}
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center glass transition-all group-hover:border-purple-500/40 group-hover:scale-110">
                    <ArrowRight size={14} style={{ color }} />
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="tag mb-4 inline-block">How We Work</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl gradient-text mb-4">
              Our 2026 Growth Framework
            </h2>
            <p className="font-body max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              A proven five-phase system built for the speed of modern markets — from zero to scaling in 90 days.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            {processSteps.map(({ n, title, desc }, i) => (
              <GlassCard key={n} glow delay={i * 0.1} className="flex-1 p-6 text-center group">
                <div className="font-mono text-5xl font-bold mb-4 transition-all group-hover:scale-110"
                  style={{ color: `rgba(168,85,247,0.15)` }}>{n}</div>
                <h3 className="font-display font-bold text-base mb-2"
                  style={{ color: 'var(--text-primary)' }}>{title}</h3>
                <p className="font-body text-sm leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}>{desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            className="glass-strong p-14 rounded-[2.5rem] relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 pointer-events-none rounded-[2.5rem]"
              style={{ background: 'radial-gradient(ellipse at center, rgba(138,43,226,0.10) 0%, transparent 70%)' }} />
            <div className="relative z-10">
              <span className="tag mb-5 inline-block">Free for a Limited Time</span>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl gradient-text mb-5 leading-tight">
                Free 30-Min Strategy Session<br />for 2026 Brands
              </h2>
              <p className="font-body mb-8 max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                We're freshly launched and hungry. Book a free strategy call — we'll audit your brand,
                identify your biggest growth lever, and map out exactly how we'd grow you. No pitch, no pressure.
              </p>
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2 text-lg py-4 px-10">
                Book Free Strategy Call <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Zap, Target, TrendingUp, Globe, Star, ChevronRight, Play } from 'lucide-react'
import CosmicPortal from '../components/CosmicPortal'
import GlassCard from '../components/Glasscard'
import AnimatedCounter from '../components/Animatedcounter'

const services = [
  { icon: Zap,         title: 'Performance Marketing', desc: 'AI-driven campaigns that maximise ROI across every digital touchpoint.' },
  { icon: Target,      title: 'Brand Strategy',        desc: 'Craft identities that resonate — memorable, timeless, powerful.' },
  { icon: TrendingUp,  title: 'Growth Hacking',        desc: 'Data-first strategies to unlock exponential and sustainable growth.' },
  { icon: Globe,       title: 'Digital Presence',      desc: 'Own every corner of the digital universe — SEO, social, and beyond.' },
]

const stats = [
  { value: '500', suffix: '+',  label: 'Brands Elevated' },
  { value: '12',  suffix: 'B+', label: 'Ad Revenue Managed' },
  { value: '98',  suffix: '%',  label: 'Client Retention' },
  { value: '47',  suffix: 'x',  label: 'Avg ROI Delivered' },
]

const logos = ['Nexora', 'Veltrix', 'Solara', 'Quantic', 'Hypelab', 'Luminos']

export default function Home({ theme }) {
  const isLight = theme === 'light'
  const heroRef  = useRef(null)
  const { scrollY } = useScroll()
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0])
  const heroScale   = useTransform(scrollY, [0, 500], [1, 1.08])
  const heroY       = useTransform(scrollY, [0, 500], [0, -80])

  /* ── derived colours that flip with theme ── */
  const textPrimary   = isLight ? '#0D0B1F' : '#ffffff'
  const textSecondary = isLight ? 'rgba(13,11,31,0.6)'  : 'rgba(255,255,255,0.5)'
  const textMuted     = isLight ? 'rgba(13,11,31,0.4)'  : 'rgba(255,255,255,0.4)'
  const heroBg        = isLight
    ? 'radial-gradient(ellipse 120% 80% at 50% 60%, rgba(138,43,226,0.07) 0%, transparent 65%), #F4F3FF'
    : 'radial-gradient(ellipse 120% 80% at 50% 60%, rgba(138,43,226,0.12) 0%, transparent 65%), #05070D'
  const horizonGlow   = isLight
    ? 'radial-gradient(ellipse 80% 100% at 50% 100%, rgba(138,43,226,0.10) 0%, transparent 70%)'
    : 'radial-gradient(ellipse 80% 100% at 50% 100%, rgba(138,43,226,0.25) 0%, transparent 70%)'
  const statsBg       = isLight
    ? 'linear-gradient(135deg, rgba(138,43,226,0.06) 0%, rgba(244,243,255,0.95) 100%)'
    : 'linear-gradient(135deg, rgba(138,43,226,0.08) 0%, rgba(5,7,13,0.90) 100%)'
  const tickerBorder  = isLight ? 'rgba(138,43,226,0.10)' : 'rgba(255,255,255,0.05)'
  const videoCardBg   = isLight
    ? 'radial-gradient(ellipse at center, rgba(138,43,226,0.08) 0%, rgba(244,243,255,0.9) 100%)'
    : 'radial-gradient(ellipse at center, rgba(138,43,226,0.15) 0%, rgba(5,7,13,0.9) 100%)'
  const ctaBg         = isLight
    ? 'radial-gradient(ellipse at center, rgba(138,43,226,0.06) 0%, transparent 70%)'
    : 'radial-gradient(ellipse at center, rgba(138,43,226,0.12) 0%, transparent 70%)'

  return (
    <div className="relative overflow-hidden">

      {/* ══════════ HERO ══════════ */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden transition-all duration-500"
        style={{ background: heroBg }}
      >
        {/* Three.js portal */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ opacity: heroOpacity, scale: heroScale }}
        >
          <CosmicPortal />
        </motion.div>

        {/* Horizon glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-64 z-1 pointer-events-none"
          style={{ background: horizonGlow }} />

        {/* Expanding rings */}
        <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
          {[1,2,3].map(i => (
            <div key={i} className="absolute rounded-full"
              style={{
                width: `${200 + i*180}px`, height: `${200 + i*180}px`,
                border: `1px solid ${isLight ? 'rgba(138,43,226,0.08)' : 'rgba(168,85,247,0.10)'}`,
                animation: `ring-expand ${3 + i*0.8}s ease-out ${i*1.2}s infinite`,
              }} />
          ))}
        </div>

        {/* Content */}
        <motion.div className="relative z-10 text-center px-6 max-w-5xl mx-auto" style={{ y: heroY }}>

          {/* Badge */}
          <motion.div className="inline-flex items-center gap-2 mb-8"
            initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}>
            <span className="tag">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              New · AI-Powered Marketing Suite Launched
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="font-display font-extrabold leading-[0.9] tracking-tight mb-6"
            style={{ fontSize: 'clamp(2.8rem,8vw,7rem)' }}
            initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }}
            transition={{ delay:0.5, duration:0.9 }}
          >
            <span className="block" style={{ color: textPrimary }}>Think Beyond</span>
            <span className="block gradient-text-shimmer">Growth with</span>
            <span className="block gradient-text">ADRIVAURA</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            className="font-body text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed"
            style={{ color: textSecondary }}
            initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.9 }}
          >
            Digital Marketing from Another Dimension. We engineer brands that dominate the cosmos —
            precision-crafted, performance-obsessed, future-ready.
          </motion.p>

          {/* CTAs */}
          <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.1 }}>
            <Link to="/contact" className="btn-primary flex items-center gap-2 text-base">
              Launch Your Brand <ArrowRight size={18} />
            </Link>
            <Link to="/reviews" className="btn-outline flex items-center gap-2 text-base">
              View Case Studies
            </Link>
          </motion.div>

          {/* Micro stats */}
          <motion.div className="flex items-center justify-center gap-8 mt-14 flex-wrap"
            initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.4 }}>
            {[['500+','Brands'],['$12B+','Revenue'],['98%','Retention']].map(([n,l]) => (
              <div key={l} className="text-center">
                <div className="font-display font-bold text-xl gradient-text">{n}</div>
                <div className="font-body text-xs mt-0.5" style={{ color: textMuted }}>{l}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y:[0,8,0] }} transition={{ duration:2, repeat:Infinity }}>
          <div className="flex flex-col items-center gap-1">
            <span className="font-mono text-xs tracking-widest" style={{ color: textMuted }}>SCROLL</span>
            <div className="w-px h-12 bg-gradient-to-b from-purple-500/50 to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* ══════════ LOGO TICKER ══════════ */}
      <section className="py-12 relative z-10 overflow-hidden transition-colors duration-500"
        style={{ borderTop: `1px solid ${tickerBorder}`, borderBottom: `1px solid ${tickerBorder}` }}>
        <div className="flex items-center gap-2 mb-4 px-16">
          <div className="line-glow flex-1" />
          <span className="font-mono text-xs tracking-widest px-4" style={{ color: textMuted }}>
            TRUSTED BY VISIONARY BRANDS
          </span>
          <div className="line-glow flex-1" />
        </div>
        <div className="flex gap-16 overflow-hidden whitespace-nowrap">
          {[...logos,...logos,...logos].map((logo,i) => (
            <span key={i}
              className="font-display font-bold text-xl flex-shrink-0 transition-colors"
              style={{ color: isLight ? 'rgba(13,11,31,0.12)' : 'rgba(255,255,255,0.12)' }}>
              {logo}
            </span>
          ))}
        </div>
      </section>

      {/* ══════════ SERVICES ══════════ */}
      <section className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16"
            initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
            <span className="tag mb-4 inline-block">Our Capabilities</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl gradient-text mb-4">
              Services Built for Dominance
            </h2>
            <p className="max-w-xl mx-auto font-body" style={{ color: textSecondary }}>
              Every service is engineered to push your brand beyond limits — into territory your competitors can't reach.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map(({ icon:Icon, title, desc }, i) => (
              <GlassCard key={title} glow delay={i*0.1} className="p-8 group">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110 group-hover:rotate-3"
                    style={{ background:'linear-gradient(135deg,rgba(138,43,226,0.3),rgba(168,85,247,0.2))', border:'1px solid rgba(168,85,247,0.3)' }}>
                    <Icon size={22} className="text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-2 group-hover:gradient-text transition-all"
                      style={{ color: textPrimary }}>
                      {title}
                    </h3>
                    <p className="font-body text-sm leading-relaxed" style={{ color: textSecondary }}>{desc}</p>
                  </div>
                  <ChevronRight size={18} className="ml-auto text-purple-400/30 group-hover:text-purple-400 transition-colors flex-shrink-0 mt-1" />
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/services" className="btn-outline inline-flex items-center gap-2">
              Explore All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="glass-strong p-10 rounded-3xl relative overflow-hidden"
            style={{ background: statsBg }}>
            <div className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{ background: isLight
                ? 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(138,43,226,0.05) 0%, transparent 70%)'
                : 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(138,43,226,0.08) 0%, transparent 70%)' }} />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
              {stats.map(({ value, suffix, label }, i) => (
                <motion.div key={label} className="text-center"
                  initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                  viewport={{ once:true }} transition={{ delay:i*0.1 }}>
                  <div className="font-display font-extrabold text-4xl md:text-5xl gradient-text mb-2">
                    <AnimatedCounter target={value} suffix={suffix} />
                  </div>
                  <div className="font-body text-sm" style={{ color: textMuted }}>{label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ HOW WE WORK ══════════ */}
      <section className="section-padding relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity:0, x:-40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
              <span className="tag mb-6 inline-block">How We Work</span>
              <h2 className="font-display font-bold text-4xl md:text-5xl mb-6 leading-tight"
                style={{ color: textPrimary }}>
                The Methodology Behind the{' '}
                <span className="gradient-text">Magic</span>
              </h2>
              <p className="font-body mb-8 leading-relaxed" style={{ color: textSecondary }}>
                Our proprietary 5-phase framework combines deep audience psychology with cutting-edge AI tools
                to create campaigns that don't just convert — they captivate.
              </p>
              <div className="space-y-4">
                {['Research & Data Extraction','Creative Strategy & Story','Precision Launch & Targeting','Optimize & Scale'].map((step,i) => (
                  <div key={step} className="flex items-center gap-4">
                    <div className="w-7 h-7 rounded-full border border-purple-500/40 flex items-center justify-center flex-shrink-0">
                      <span className="font-mono text-xs text-purple-400">{String(i+1).padStart(2,'0')}</span>
                    </div>
                    <span className="font-body text-sm" style={{ color: textSecondary }}>{step}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn-primary inline-flex items-center gap-2 mt-10">
                Our Story <ArrowRight size={16} />
              </Link>
            </motion.div>

            {/* Video card */}
            <motion.div className="relative" initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
              <div className="relative rounded-3xl overflow-hidden aspect-video flex items-center justify-center glass-strong"
                style={{ background: videoCardBg }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-64 h-64">
                    <div className="absolute inset-0 rounded-full border border-purple-500/20"
                      style={{ animation:'spin 20s linear infinite' }} />
                    <div className="absolute inset-8 rounded-full border border-purple-400/10"
                      style={{ animation:'spin 15s linear infinite reverse' }} />
                    <div className="absolute inset-16 rounded-full border border-purple-300/15"
                      style={{ animation:'spin 20s linear infinite' }} />
                  </div>
                </div>
                <button className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center group"
                  style={{ background:'linear-gradient(135deg,#8A2BE2,#A855F7)', boxShadow:'0 0 30px rgba(168,85,247,0.5)' }}>
                  <Play size={22} className="text-white ml-1 group-hover:scale-110 transition-transform" />
                </button>
                <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-xl">
                  <span className="font-mono text-xs text-purple-400">WATCH REEL</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center gap-4"
                  style={{ background:'linear-gradient(to top, rgba(5,7,13,0.9), transparent)' }}>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_,i) => <Star key={i} size={12} className="text-purple-400 fill-purple-400" />)}
                  </div>
                  <span className="font-body text-white/50 text-xs">Trusted by 500+ global brands</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="py-24 relative z-10 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div className="glass-strong p-16 rounded-[2.5rem] relative overflow-hidden"
            initial={{ opacity:0, scale:0.95 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }}>
            <div className="absolute inset-0 rounded-[2.5rem] pointer-events-none"
              style={{ background: ctaBg }} />
            <div className="relative z-10">
              <span className="tag mb-6 inline-block">Ready to Launch?</span>
              <h2 className="font-display font-extrabold text-4xl md:text-6xl gradient-text mb-6 leading-tight">
                Your Brand's Next Chapter Starts Here
              </h2>
              <p className="font-body mb-10 max-w-xl mx-auto" style={{ color: textSecondary }}>
                Join 500+ brands that trusted ADRIVAURA to take them beyond the ordinary.
              </p>
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2 text-lg py-4 px-10">
                Start Your Journey <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
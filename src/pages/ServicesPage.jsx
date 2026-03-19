import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SERVICES } from '../data'
import SectionHeader from '../components/SectionHeader'
import ServiceCard from '../components/ServiceCard'
import FadeInSection from '../components/FadeInSection'

const PROCESS_STEPS = [
  { step: '01', title: 'Discovery', desc: 'Deep-dive audit of your brand, audience, competitive landscape, and growth blockers.' },
  { step: '02', title: 'Strategy',  desc: 'Custom roadmap engineered around your unique goals, budget, and timeline.' },
  { step: '03', title: 'Execute',   desc: 'Precision-launched campaigns with creative excellence and relentless optimization.' },
  { step: '04', title: 'Compound',  desc: 'Amplify what works, iterate ruthlessly, and build compounding returns month over month.' },
]

const PRICING_PLANS = [
  {
    name: 'Launchpad',
    price: '₹25K',
    period: '/month',
    features: ['2 Services', 'Monthly Reports', 'Dedicated Manager', 'Priority Support'],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Orbit',
    price: '₹65K',
    period: '/month',
    features: ['4 Services', 'Weekly Reports', 'Strategy Calls', 'Creative Suite', 'A/B Testing'],
    cta: 'Most Popular',
    highlight: true,
  },
  {
    name: 'Galaxy',
    price: 'Custom',
    period: '',
    features: ['All Services', 'Daily Reports', 'Dedicated Team', 'Full Creative Studio', 'Growth Guarantee'],
    cta: 'Contact Us',
    highlight: false,
  },
]

export default function ServicesPage() {
  const navigate = useNavigate()

  return (
    <div style={{ paddingTop: 96, minHeight: '100vh' }}>
      <div className="max-w-6xl mx-auto px-6 pb-24">

        <SectionHeader
          label="Our Services"
          title="Growth from"
          highlight="Another Orbit"
          subtitle="Six specialized verticals of digital excellence, each engineered to deliver extraordinary results for ambitious brands."
        />

        {/* All 6 service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-24">
          {SERVICES.map((svc, i) => <ServiceCard key={i} svc={svc} index={i} />)}
        </div>

        <div className="glow-divider mb-24" />

        {/* Process steps */}
        <SectionHeader label="How We Work" title="The Launch" highlight="Protocol" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {PROCESS_STEPS.map((item, i) => (
            <FadeInSection key={i} delay={i * 0.12}>
              <div className="text-center">
                <div style={{
                  width: 64, height: 64, borderRadius: '50%', margin: '0 auto 20px',
                  background: 'rgba(168, 85, 247, 0.08)',
                  border: '2px solid rgba(168, 85, 247, 0.35)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: '"Orbitron", sans-serif', fontWeight: 900,
                  color: 'var(--accent)', fontSize: '1rem',
                  boxShadow: '0 0 24px rgba(168, 85, 247, 0.18)',
                  animation: 'planetPulse 3s ease-in-out infinite',
                  animationDelay: `${i * 0.4}s`,
                }}>
                  {item.step}
                </div>
                <h3 style={{ fontFamily: '"Orbitron", sans-serif', color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 700, marginBottom: 10 }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  {item.desc}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>

        {/* Pricing plans */}
        <FadeInSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {PRICING_PLANS.map((plan, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                style={{
                  padding: 32, borderRadius: 20,
                  background: plan.highlight
                    ? 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(168,85,247,0.1))'
                    : 'var(--card-bg)',
                  border: plan.highlight
                    ? '1px solid rgba(168, 85, 247, 0.5)'
                    : '1px solid var(--border-subtle)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: plan.highlight ? '0 0 50px rgba(168,85,247,0.2)' : 'none',
                  position: 'relative', overflow: 'hidden',
                  transition: 'transform 0.3s ease',
                }}
              >
                {plan.highlight && (
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                    background: 'linear-gradient(90deg, transparent, #A855F7, transparent)',
                  }} />
                )}

                <h3 style={{ fontFamily: '"Orbitron", sans-serif', color: 'var(--text-primary)', fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>
                  {plan.name}
                </h3>
                <div style={{ marginBottom: 20 }}>
                  <span style={{ fontFamily: '"Orbitron", sans-serif', fontWeight: 900, fontSize: '2rem', color: 'var(--accent)' }}>
                    {plan.price}
                  </span>
                  <span style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.9rem' }}>
                    {plan.period}
                  </span>
                </div>

                {plan.features.map((feature, fi) => (
                  <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <span style={{ color: '#A855F7', fontSize: '0.8rem' }}>✦</span>
                    <span style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.9rem' }}>{feature}</span>
                  </div>
                ))}

                <motion.button
                  onClick={() => navigate('/contact')}
                  className={plan.highlight ? 'btn-primary' : 'btn-secondary'}
                  whileTap={{ scale: 0.96 }}
                  style={{ width: '100%', marginTop: 20, padding: '12px', fontSize: '0.78rem' }}
                >
                  {plan.cta}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </FadeInSection>

        <FadeInSection>
          <div className="text-center">
            <motion.button
              onClick={() => navigate('/contact')}
              className="btn-primary"
              whileTap={{ scale: 0.96 }}
              style={{ padding: '17px 52px', fontSize: '0.88rem' }}
            >
              Request a Custom Proposal
            </motion.button>
          </div>
        </FadeInSection>

      </div>
    </div>
  )
}

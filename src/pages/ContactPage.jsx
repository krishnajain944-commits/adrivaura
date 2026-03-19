import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import FadeInSection from '../components/FadeInSection'

const CONTACT_INFO = [
  { icon: '📧', label: 'Email Us',  value: 'hello@adrivaura.com'         },
  { icon: '📱', label: 'Call Us',   value: '+91 98765 43210'              },
  { icon: '📍', label: 'Find Us',   value: 'Jaipur, Rajasthan, India'     },
  { icon: '⏰', label: 'Hours',     value: 'Mon – Sat, 9AM – 7PM IST'     },
]

const SOCIAL_LINKS = ['Instagram', 'LinkedIn', 'Twitter', 'YouTube']

const BUDGET_OPTIONS = ['Under ₹25K', '₹25K – 50K', '₹50K – 1L', '₹1L – 3L', '₹3L+', 'Custom']

const SERVICE_OPTIONS = [
  'Video Editing',
  'Graphic Design',
  'Performance Marketing',
  'SEO Optimization',
  'Social Media Marketing',
  'Content Strategy',
  'Full Suite Package',
]

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', company: '', service: '', budget: '', message: '',
  })
  const [focused, setFocused] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (validate()) setSubmitted(true)
  }

  const inputStyle = (field) => ({
    background: focused === field ? 'rgba(168, 85, 247, 0.07)' : 'var(--card-bg)',
    border: `1px solid ${errors[field] ? 'rgba(239, 68, 68, 0.5)' : focused === field ? 'rgba(168, 85, 247, 0.55)' : 'var(--border-subtle)'}`,
    borderRadius: 12, padding: '14px 18px',
    color: 'var(--text-primary)',
    fontFamily: '"Rajdhani", sans-serif', fontSize: '1rem',
    width: '100%', display: 'block',
    transition: 'all 0.3s ease',
    boxShadow: focused === field ? '0 0 22px rgba(168, 85, 247, 0.12)' : 'none',
    outline: 'none',
  })

  const labelStyle = {
    display: 'block', color: 'var(--text-muted)',
    fontFamily: '"Rajdhani", sans-serif',
    fontSize: '0.78rem', letterSpacing: '0.12em', marginBottom: 7,
  }

  const errorStyle = {
    color: 'rgba(239,68,68,0.8)',
    fontFamily: '"Rajdhani", sans-serif',
    fontSize: '0.78rem', marginTop: 4,
  }

  return (
    <div style={{ paddingTop: 96, minHeight: '100vh' }}>
      <div className="max-w-6xl mx-auto px-6 pb-24">

        <SectionHeader
          label="Get in Touch"
          title="Launch Your"
          highlight="Mission"
          subtitle="Ready for extraordinary results? Tell us about your brand and let's chart the course to your next orbit."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Left sidebar: contact info */}
          <div className="lg:col-span-2">
            <FadeInSection direction="right">

              {/* Contact info rows */}
              <div className="space-y-6 mb-10">
                {CONTACT_INFO.map((info, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}
                  >
                    <div style={{
                      width: 50, height: 50, borderRadius: 12, flexShrink: 0,
                      background: 'rgba(168, 85, 247, 0.08)',
                      border: '1px solid rgba(168, 85, 247, 0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.1rem',
                    }}>
                      {info.icon}
                    </div>
                    <div>
                      <p className="section-label" style={{ fontSize: '0.6rem', marginBottom: 4 }}>{info.label}</p>
                      <p style={{ color: 'var(--text-primary)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.95rem' }}>
                        {info.value}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social links */}
              <div className="p-6 rounded-2xl mb-6" style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-accent)',
                backdropFilter: 'blur(12px)',
              }}>
                <p className="section-label" style={{ marginBottom: 14 }}>Follow Our Orbit</p>
                <div className="flex flex-wrap gap-3">
                  {SOCIAL_LINKS.map(s => (
                    <span key={s} style={{
                      padding: '7px 14px',
                      background: 'rgba(168, 85, 247, 0.08)',
                      border: '1px solid rgba(168, 85, 247, 0.2)',
                      borderRadius: 8, color: 'var(--text-muted)',
                      fontFamily: '"Rajdhani", sans-serif', fontWeight: 600, fontSize: '0.85rem',
                    }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Response time badge */}
              <div className="p-5 rounded-2xl" style={{
                background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(168,85,247,0.05))',
                border: '1px solid rgba(168, 85, 247, 0.2)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: '1.3rem' }}>⚡</span>
                  <div>
                    <p style={{ fontFamily: '"Orbitron", sans-serif', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 700 }}>
                      Lightning Response
                    </p>
                    <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.85rem' }}>
                      We reply within 4 hours on weekdays
                    </p>
                  </div>
                </div>
              </div>

            </FadeInSection>
          </div>

          {/* Right side: contact form */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl"
              style={{
                background: 'var(--card-bg)',
                border: '1px solid var(--border-accent)',
                backdropFilter: 'blur(20px)',
                position: 'relative', overflow: 'hidden',
              }}
            >
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: 'linear-gradient(90deg, transparent, #A855F7, transparent)',
              }} />

              {submitted ? (
                /* Success state */
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="text-center py-16"
                >
                  <div style={{ fontSize: '4.5rem', marginBottom: 20 }}>🚀</div>
                  <h3 style={{ fontFamily: '"Orbitron", sans-serif', color: 'var(--accent)', fontSize: '1.6rem', fontWeight: 800, marginBottom: 14 }}>
                    Mission Received!
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontFamily: '"Rajdhani", sans-serif', fontSize: '1rem', lineHeight: 1.8 }}>
                    Your message has entered our orbit.<br />We'll respond within 4 business hours.
                  </p>
                  <motion.button
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary"
                    whileTap={{ scale: 0.96 }}
                    style={{ marginTop: 28, padding: '12px 30px', fontSize: '0.8rem' }}
                  >
                    Send Another Message
                  </motion.button>
                </motion.div>
              ) : (
                /* Form fields */
                <div>
                  <h3 style={{ fontFamily: '"Orbitron", sans-serif', color: 'var(--text-primary)', fontSize: '1rem', fontWeight: 700, marginBottom: 24, letterSpacing: '0.08em' }}>
                    Tell Us About Your Project
                  </h3>

                  {/* Name + Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label style={labelStyle}>YOUR NAME *</label>
                      <input
                        type="text" placeholder="e.g. Aditya Verma"
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused(null)}
                        style={inputStyle('name')}
                      />
                      {errors.name && <p style={errorStyle}>{errors.name}</p>}
                    </div>
                    <div>
                      <label style={labelStyle}>EMAIL ADDRESS *</label>
                      <input
                        type="email" placeholder="you@company.com"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        onFocus={() => setFocused('email')}
                        onBlur={() => setFocused(null)}
                        style={inputStyle('email')}
                      />
                      {errors.email && <p style={errorStyle}>{errors.email}</p>}
                    </div>
                  </div>

                  {/* Company + Service */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label style={labelStyle}>COMPANY NAME</label>
                      <input
                        type="text" placeholder="Your Company Ltd."
                        value={form.company}
                        onChange={e => setForm({ ...form, company: e.target.value })}
                        onFocus={() => setFocused('company')}
                        onBlur={() => setFocused(null)}
                        style={inputStyle('company')}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>SERVICE NEEDED</label>
                      <select
                        value={form.service}
                        onChange={e => setForm({ ...form, service: e.target.value })}
                        onFocus={() => setFocused('service')}
                        onBlur={() => setFocused(null)}
                        style={{ ...inputStyle('service'), appearance: 'none', WebkitAppearance: 'none' }}
                      >
                        <option value="" style={{ background: '#0B0F1A', color: '#fff' }}>Select a service…</option>
                        {SERVICE_OPTIONS.map(s => (
                          <option key={s} value={s} style={{ background: '#0B0F1A', color: '#fff' }}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Budget selector */}
                  <div className="mb-5">
                    <label style={labelStyle}>MONTHLY BUDGET</label>
                    <div className="flex flex-wrap gap-3">
                      {BUDGET_OPTIONS.map(b => (
                        <motion.button
                          key={b}
                          onClick={() => setForm({ ...form, budget: b })}
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          style={{
                            padding: '9px 18px', borderRadius: 50,
                            fontFamily: '"Rajdhani", sans-serif', fontWeight: 600, fontSize: '0.83rem',
                            transition: 'all 0.25s',
                            background: form.budget === b ? 'linear-gradient(135deg, #7C3AED, #A855F7)' : 'rgba(168, 85, 247, 0.05)',
                            border: `1px solid ${form.budget === b ? 'transparent' : 'rgba(168, 85, 247, 0.2)'}`,
                            color: form.budget === b ? '#fff' : 'var(--text-muted)',
                            boxShadow: form.budget === b ? '0 0 18px rgba(168, 85, 247, 0.42)' : 'none',
                          }}
                        >
                          {b}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-7">
                    <label style={labelStyle}>YOUR MESSAGE *</label>
                    <textarea
                      rows={5}
                      placeholder="Describe your brand, current challenges, and what success looks like for you…"
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      style={{ ...inputStyle('message'), resize: 'vertical' }}
                    />
                    {errors.message && <p style={errorStyle}>{errors.message}</p>}
                  </div>

                  <motion.button
                    onClick={handleSubmit}
                    className="btn-primary"
                    whileTap={{ scale: 0.97 }}
                    style={{ width: '100%', padding: '17px', fontSize: '0.88rem', borderRadius: 14 }}
                  >
                    Launch Your Project 🚀
                  </motion.button>

                  <p style={{ color: 'var(--text-faint)', fontFamily: '"Rajdhani", sans-serif', fontSize: '0.8rem', textAlign: 'center', marginTop: 14 }}>
                    We respond within 4 business hours. No spam, ever.
                  </p>
                </div>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  )
}

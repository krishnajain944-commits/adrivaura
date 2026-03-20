import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle, Loader, MessageSquare, Calendar, Rocket } from 'lucide-react'
import GlassCard from '../components/Glasscard'

const serviceOptions = [
  'Performance Marketing', 'Brand Strategy', 'Growth Hacking',
  'SEO & Content', 'Social Media', 'Web Design', 'Analytics', 'Other',
]
const budgets = ['< $5K/mo', '$5K–$15K/mo', '$15K–$50K/mo', '$50K+/mo', 'Project-based']

const contactInfo = [
  { icon: Mail,   label: 'Email',  value: 'krishnajain944@gmail.com',  sub: 'We reply within 4 hours' },
  { icon: Phone,  label: 'Phone',  value: '+91 88245 02055',           sub: 'Mon–Fri 10am–7pm IST' },
  { icon: MapPin, label: 'HQ',     value: 'New York · London · Dubai', sub: 'Remote-first team' },
]

const faqs = [
  { q: 'How quickly can you get started?',     a: 'For most engagements we can kick off within 5–7 business days after contract signing.' },
  { q: 'Do you work with startups?',            a: 'Absolutely. We work with brands at every stage — from pre-launch to enterprise.' },
  { q: 'Is there a minimum contract?',          a: 'For retainer services we ask for an initial 3-month commitment. Projects are scoped individually.' },
  { q: 'Do you offer performance-based pricing?', a: 'Yes — for eligible clients we offer hybrid retainer + performance models tied to agreed KPIs.' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', budget: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 2000))
    setSubmitting(false)
    setSubmitted(true)
  }

  /* ── shared input style (works dark + light) ── */
  const inputStyle = {
    width: '100%',
    background: 'var(--glass-bg)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '12px',
    padding: '12px 16px',
    fontFamily: 'inherit',
    fontSize: '14px',
    color: 'var(--text-primary)',
    outline: 'none',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    transition: 'border-color 0.2s',
  }

  return (
    <div className="min-h-screen pt-28">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <motion.div className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
            <span className="tag mb-6 inline-block">Get In Touch</span>
            <h1 className="font-display font-extrabold text-5xl md:text-7xl gradient-text mb-6">
              Let's Build<br />Something Epic
            </h1>
            <p className="font-body text-xl max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Tell us about your brand. We'll tell you exactly how we'll take it to another dimension.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">

            {/* ── Left column ── */}
            <div className="space-y-6">

              {/* Quick action cards */}
              {[
                { icon: MessageSquare, title: 'Discovery Call', desc: 'Book a free 30-min strategy call', cta: 'Book Now →',      color: '#8A2BE2' },
                { icon: Calendar,      title: 'Full Audit',     desc: 'Get a free marketing audit report', cta: 'Request Audit →', color: '#A855F7' },
                { icon: Rocket,        title: 'Fast Launch',    desc: 'Start a project in 5 days',        cta: 'Get Started →',   color: '#6366f1' },
              ].map(({ icon: Icon, title, desc, cta, color }, i) => (
                <GlassCard key={title} glow delay={i * 0.1} className="p-5 group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                      style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-display font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{title}</div>
                      <div className="font-body text-xs" style={{ color: 'var(--text-muted)' }}>{desc}</div>
                    </div>
                    <span className="font-mono text-xs flex-shrink-0" style={{ color }}>{cta}</span>
                  </div>
                </GlassCard>
              ))}

              {/* Contact info */}
              <div className="glass p-6 rounded-2xl space-y-5">
                {contactInfo.map(({ icon: Icon, label, value, sub }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl glass flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={15} className="text-purple-400" />
                    </div>
                    <div>
                      <div className="font-mono text-xs uppercase tracking-widest mb-0.5"
                        style={{ color: 'var(--text-muted)' }}>{label}</div>
                      <div className="font-body text-sm" style={{ color: 'var(--text-primary)' }}>{value}</div>
                      <div className="font-body text-xs" style={{ color: 'var(--text-muted)' }}>{sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* FAQ */}
              <div className="glass p-6 rounded-2xl">
                <h3 className="font-display font-semibold text-sm mb-4" style={{ color: 'var(--text-primary)' }}>Quick FAQ</h3>
                <div className="space-y-2">
                  {faqs.map((faq, i) => (
                    <div key={i} className="pb-2" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <button className="w-full text-left py-2 flex items-start justify-between gap-2"
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                        <span className="font-body text-xs leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}>{faq.q}</span>
                        <span className="text-purple-400 flex-shrink-0 font-mono text-sm">
                          {openFaq === i ? '−' : '+'}
                        </span>
                      </button>
                      {openFaq === i && (
                        <motion.p className="font-body text-xs leading-relaxed pb-2"
                          style={{ color: 'var(--text-muted)' }}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}>
                          {faq.a}
                        </motion.p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right: Form ── */}
            <div className="lg:col-span-2">
              {submitted ? (
                <motion.div
                  className="glass-strong rounded-3xl min-h-[600px] flex flex-col items-center justify-center p-12 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}>
                  <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                    style={{ background: 'linear-gradient(135deg, rgba(138,43,226,0.25), rgba(168,85,247,0.15))', border: '1px solid rgba(168,85,247,0.4)' }}>
                    <CheckCircle size={40} className="text-purple-400" />
                  </motion.div>
                  <h2 className="font-display font-bold text-3xl gradient-text mb-4">Message Received!</h2>
                  <p className="font-body max-w-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    We'll review your brief and reach out within 4 hours. Get ready — something epic is coming.
                  </p>
                  <div className="mt-8 flex gap-3">
                    {[...Array(3)].map((_, i) => (
                      <motion.div key={i} className="w-2 h-2 rounded-full bg-purple-400"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }} />
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.form onSubmit={handleSubmit}
                  className="glass-strong rounded-3xl p-8 md:p-10"
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}>

                  <h2 className="font-display font-bold text-2xl mb-8"
                    style={{ color: 'var(--text-primary)' }}>
                    Tell Us About Your Project
                  </h2>

                  {/* Row 1 */}
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    {[['name','Your Name *','text'],['email','Email Address *','email']].map(([field, label, type]) => (
                      <div key={field}>
                        <label className="font-mono text-xs uppercase tracking-widest mb-1.5 block"
                          style={{ color: 'var(--text-muted)' }}>{label}</label>
                        <input
                          type={type}
                          value={form[field]}
                          onChange={e => set(field, e.target.value)}
                          required
                          placeholder={label.replace(' *', '')}
                          style={inputStyle}
                          onFocus={e => e.target.style.borderColor = 'rgba(168,85,247,0.5)'}
                          onBlur={e => e.target.style.borderColor = 'var(--border-subtle)'}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Company */}
                  <div className="mb-4">
                    <label className="font-mono text-xs uppercase tracking-widest mb-1.5 block"
                      style={{ color: 'var(--text-muted)' }}>Company / Brand</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={e => set('company', e.target.value)}
                      placeholder="Your company name"
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(168,85,247,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border-subtle)'}
                    />
                  </div>

                  {/* Service chips */}
                  <div className="mb-4">
                    <label className="font-mono text-xs uppercase tracking-widest mb-3 block"
                      style={{ color: 'var(--text-muted)' }}>Service Needed *</label>
                    <div className="flex flex-wrap gap-2">
                      {serviceOptions.map(s => (
                        <button key={s} type="button" onClick={() => set('service', s)}
                          className="px-3 py-1.5 rounded-full text-xs font-body transition-all duration-200"
                          style={{
                            background: form.service === s
                              ? 'linear-gradient(135deg,#8A2BE2,#A855F7)'
                              : 'var(--glass-bg)',
                            border: `1px solid ${form.service === s ? 'transparent' : 'var(--border-subtle)'}`,
                            color: form.service === s ? '#fff' : 'var(--text-secondary)',
                            boxShadow: form.service === s ? '0 0 12px rgba(138,43,226,0.4)' : 'none',
                          }}>
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget chips */}
                  <div className="mb-4">
                    <label className="font-mono text-xs uppercase tracking-widest mb-3 block"
                      style={{ color: 'var(--text-muted)' }}>Monthly Budget</label>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map(b => (
                        <button key={b} type="button" onClick={() => set('budget', b)}
                          className="px-3 py-1.5 rounded-full text-xs font-body transition-all duration-200"
                          style={{
                            background: form.budget === b ? 'rgba(168,85,247,0.15)' : 'var(--glass-bg)',
                            border: `1px solid ${form.budget === b ? 'rgba(168,85,247,0.5)' : 'var(--border-subtle)'}`,
                            color: form.budget === b ? '#A855F7' : 'var(--text-secondary)',
                          }}>
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-8">
                    <label className="font-mono text-xs uppercase tracking-widest mb-1.5 block"
                      style={{ color: 'var(--text-muted)' }}>Tell Us More</label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={e => set('message', e.target.value)}
                      placeholder="Describe your goals, challenges, or anything that helps us understand your brand..."
                      style={{ ...inputStyle, resize: 'none' }}
                      onFocus={e => e.target.style.borderColor = 'rgba(168,85,247,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border-subtle)'}
                    />
                  </div>

                  {/* Submit */}
                  <button type="submit" disabled={submitting}
                    className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-base disabled:opacity-50">
                    {submitting ? (
                      <><Loader size={18} className="animate-spin" /> Sending your brief...</>
                    ) : (
                      <><Send size={18} /> Launch My Brand Journey</>
                    )}
                  </button>

                  <p className="font-body text-xs text-center mt-4"
                    style={{ color: 'var(--text-faint)' }}>
                    No spam. Ever. We respond within 4 hours on business days.
                  </p>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
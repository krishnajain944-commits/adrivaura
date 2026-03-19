import FadeInSection from './FadeInSection'

export default function SectionHeader({ label, title, highlight, subtitle, center = true }) {
  return (
    <div className={`mb-16 ${center ? 'text-center' : ''}`}>
      <FadeInSection>
        <p className="section-label" style={{ marginBottom: 14 }}>{label}</p>

        <h2 style={{
          fontFamily: '"Orbitron", sans-serif',
          fontWeight: 900,
          fontSize: 'clamp(1.8rem, 4.5vw, 3.5rem)',
          color: 'var(--text-primary)',
          marginBottom: subtitle ? 18 : 0,
          lineHeight: 1.15,
        }}>
          {title}{' '}
          {highlight && (
            <span style={{
              background: 'linear-gradient(135deg, #A855F7, #7C3AED)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 20px rgba(168, 85, 247, 0.4))',
            }}>
              {highlight}
            </span>
          )}
        </h2>

        {subtitle && (
          <p style={{
            color: 'var(--text-muted)',
            fontFamily: '"Rajdhani", sans-serif',
            fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)',
            maxWidth: center ? 580 : '100%',
            margin: center ? '0 auto' : 0,
            lineHeight: 1.85,
          }}>
            {subtitle}
          </p>
        )}
      </FadeInSection>
    </div>
  )
}

import { Button } from '@/components/common/Button'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { Section } from '@/components/common/Section'
import { partners } from '@/content/partners'

export function PartnershipsSection() {
  return (
    <Section
      id="partners"
      eyebrow="Partnerships & Next Steps"
      title="Powered by Kartpetania, MJ Racing, and top mentors"
      description="Our partners unlock professional equipment, test days, and coaching so IE students can compete beyond campus."
    >
      <div className="partners-grid">
        {partners.map((partner, index) => (
          <ScrollReveal key={partner.name} delay={index * 0.1}>
            <article className="partner-card">
              {partner.image ? (
                <div className="partner-media">
                  <img src={partner.image} alt={`${partner.name} visual`} loading="lazy" />
                </div>
              ) : null}
              <h4>{partner.name}</h4>
              <p style={{ color: 'var(--color-cyan-300)', margin: 0 }}>{partner.role}</p>
              <p>{partner.description}</p>
              {partner.link ? (
                <a
                  href={partner.link}
                  target="_blank"
                  rel="noreferrer"
                  className="secondary-button"
                  style={{ width: 'fit-content', marginTop: 'var(--space-2xs)' }}
                >
                  Learn more
                </a>
              ) : null}
            </article>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal delay={0.3}>
        <div className="cta-panel" style={{ marginTop: 'var(--space-lg)' }}>
          <p className="section-eyebrow">Ready to get started?</p>
          <h3 style={{ margin: 0 }}>Join the next test & coaching day</h3>
          <p style={{ margin: 0, maxWidth: '520px', color: 'var(--text-muted)' }}>
            We keep groups tight for quality coaching. Share your karting background and whether
            you’re interested in driving, mechanics, or data — we’ll slot you into the right session.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
            <Button href="mailto:iekarting@ie.edu?subject=IE%20Karting%20-%20Test%20Day%20Request">
              Reserve a spot
            </Button>
            <Button href="#activities" variant="secondary">
              View upcoming activities
            </Button>
          </div>
        </div>
      </ScrollReveal>
    </Section>
  )
}

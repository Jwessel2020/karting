import { ScrollReveal } from '@/components/common/ScrollReveal'
import { Section } from '@/components/common/Section'
import { Tag } from '@/components/common/Tag'
import { pathwaySteps } from '@/content/pathway'

export function PathwaySection() {
  return (
    <Section
      id="pathway"
      eyebrow="Driver Development Pathway"
      title="From rental laps to national grids"
      description="Three clear phases guide members through 390cc fundamentals, Tillotson T4 single-make racing, and Rotax Max sprints. Every driver receives data-backed feedback before progressing."
      highlight
    >
      <div className="pathway-list">
        {pathwaySteps.map((step, index) => (
          <ScrollReveal key={step.id} delay={index * 0.1}>
            <article className="pathway-step">
              <div className="pathway-intro">
                <div className="card-meta">
                  <Tag label={step.stage} />
                  <Tag label={`${step.readiness}% ready`} />
                  {step.status ? <Tag label={step.status} /> : null}
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {step.media ? (
                <div className="pathway-media">
                  <img src={step.media} alt={step.title} loading="lazy" />
                </div>
              ) : null}
              <div>
                <h4>{step.focus.title}</h4>
                <ul>
                  {step.focus.points.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>{step.experience.title}</h4>
                <ul>
                  {step.experience.points.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  )
}
